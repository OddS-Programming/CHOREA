from __future__ import annotations

from pathlib import Path

from choreia.library.db import Library


def _library(tmp_path: Path) -> Library:
    return Library(tmp_path / "library.db")


def test_upsert_returns_id_and_updates_in_place(tmp_path: Path) -> None:
    library = _library(tmp_path)

    first = library.upsert_track(path="C:/music/a.mp3", title="Alpha", artist="X", duration=10)
    second = library.upsert_track(path="C:/music/a.mp3", title="Beta", artist="X", duration=10)

    assert first > 0
    assert second == first
    assert library.track(first)["title"] == "Beta"
    assert library.count_tracks() == 1
    library.close()


def test_sorting_and_search(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/1.mp3", title="Zebra", artist="Beta", album="Two", duration=5)
    library.upsert_track(path="C:/m/2.mp3", title="Apple", artist="Alpha", album="One", duration=7)
    library.upsert_track(path="C:/m/3.mp3", title="Mango", artist="Alpha", album="One", duration=6)

    by_artist = [track["title"] for track in library.list_tracks(sort="artist")]
    assert by_artist[:2] == ["Apple", "Mango"]

    assert [track["title"] for track in library.list_tracks(query="mango")] == ["Mango"]
    assert library.count_tracks("Alpha") == 2
    assert len(library.list_tracks(limit=1, offset=1)) == 1
    library.close()


def test_settings_survive_reopen(tmp_path: Path) -> None:
    path = tmp_path / "library.db"
    library = Library(path)
    library.set_setting("download_dir", "C:/Music")
    library.close()

    reopened = Library(path)
    assert reopened.setting("download_dir") == "C:/Music"
    assert reopened.setting("missing", "fallback") == "fallback"
    reopened.close()


def test_folders_are_added_once(tmp_path: Path) -> None:
    library = _library(tmp_path)

    first = library.add_folder("C:/Music/Album")
    second = library.add_folder("C:/Music/Album")

    assert first == second
    assert len(library.folders()) == 1
    library.remove_folder(first)
    assert library.folders() == []
    library.close()


def test_search_lyrics_finds_words_and_tracks_updates(tmp_path: Path) -> None:
    library = _library(tmp_path)
    first = library.upsert_track(path="C:/m/1.mp3", title="Creep", artist="Radiohead", duration=5)
    second = library.upsert_track(path="C:/m/2.mp3", title="Other", artist="Band", duration=5)
    library.set_lyrics(first, plain="When you were here before\nCouldn't look you in the eye")
    library.set_lyrics(second, plain="Совершенно другой текст")

    found = library.search_lyrics("here before")
    assert [item["id"] for item in found] == [first]
    assert "\x01here\x02" in found[0]["snippet"]

    assert [item["id"] for item in library.search_lyrics("другой")] == [second]

    library.set_lyrics(first, plain="Изменённый текст")
    assert library.search_lyrics("here") == []
    assert [item["id"] for item in library.search_lyrics("изменённый")] == [first]
    library.close()


def test_lyrics_roundtrip(tmp_path: Path) -> None:
    library = _library(tmp_path)
    track_id = library.upsert_track(path="C:/m/1.mp3", title="One")

    assert library.lyrics(track_id) is None
    library.set_lyrics(track_id, plain="первая строка", synced="[00:01.00] первая строка")
    saved = library.lyrics(track_id)
    assert saved["plain"] == "первая строка"
    assert saved["synced"].startswith("[00:01.00]")
    assert saved["source"] == "manual"

    library.set_lyrics(track_id, plain="вторая")
    assert library.lyrics(track_id)["plain"] == "вторая"
    assert library.lyrics(track_id)["synced"] is None

    library.delete_lyrics(track_id)
    assert library.lyrics(track_id) is None
    library.close()


def test_playlists(tmp_path: Path) -> None:
    library = _library(tmp_path)
    first = library.upsert_track(path="C:/m/1.mp3", title="One")
    second = library.upsert_track(path="C:/m/2.mp3", title="Two")

    playlist_id = library.create_playlist("Mix")
    assert library.playlists()[0]["tracks"] == 0

    library.add_to_playlist(playlist_id, first)
    library.add_to_playlist(playlist_id, second)
    assert [track["title"] for track in library.playlist_tracks(playlist_id)] == ["One", "Two"]

    library.remove_from_playlist(playlist_id, 0)
    tracks = library.playlist_tracks(playlist_id)
    assert [track["title"] for track in tracks] == ["Two"]
    assert [track["position"] for track in tracks] == [0]

    library.delete_playlist(playlist_id)
    assert library.playlists() == []
    library.close()


def test_albums_group_tracks(tmp_path: Path, asset) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/1.mp3", title="One", album="Same", album_artist="Artist", cover_hash="abc")
    library.upsert_track(path="C:/m/2.mp3", title="Two", album="Same", album_artist="Artist", cover_hash="")
    library.upsert_track(path="C:/m/3.mp3", title="Three", album="Other", album_artist="Artist")

    albums = library.albums()

    assert [item["album"] for item in albums] == ["Other", "Same"]
    same = albums[1]
    assert same["tracks"] == 2
    assert same["cover_hash"] == "abc"
    assert [track["title"] for track in library.album_tracks("Same", "Artist")] == ["One", "Two"]
    library.close()


def test_album_artist_falls_back_to_solo_track(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/1.mp3", title="Solo", album="Mix", artist="Main")
    library.upsert_track(path="C:/m/2.mp3", title="Duo", album="Mix", artist="Main feat. Guest")
    library.upsert_track(path="C:/m/3.mp3", title="Third", album="Mix", artist="Guest")

    album = library.albums()[0]

    assert album["album_artist"] == "Main"
    library.close()


def test_browse_signature_changes_only_with_content(tmp_path: Path) -> None:
    library = _library(tmp_path)
    folder = tmp_path / "Album"
    folder.mkdir()
    track = folder / "one.mp3"
    track.write_bytes(b"x")
    library.upsert_track(path=str(track), title="One", artist="A", album="Album", duration=10)

    first = library.browse(str(folder))
    assert first["signature"]
    assert library.browse(str(folder))["signature"] == first["signature"]

    (folder / "Extras").mkdir()
    assert library.browse(str(folder))["signature"] != first["signature"]

    second = library.browse(str(folder))
    library.upsert_track(path=str(track), title="Renamed", artist="A", album="Album", duration=10)
    assert library.browse(str(folder))["signature"] != second["signature"]
    library.close()


def test_remove_nested_folder_keeps_tracks_covered_by_the_parent(tmp_path: Path) -> None:
    library = _library(tmp_path)
    music = tmp_path / "Music"
    nested = music / "ximora"
    nested.mkdir(parents=True)
    inside = nested / "a.mp3"
    inside.write_bytes(b"x")
    outside = music / "b.mp3"
    outside.write_bytes(b"x")
    root_id = library.add_folder(music)
    nested_id = library.add_folder(nested)
    inside_id = library.upsert_track(path=str(inside), title="A", folder_id=nested_id)
    outside_id = library.upsert_track(path=str(outside), title="B", folder_id=root_id)

    removed = library.remove_folder(nested_id)

    assert removed == 0
    assert library.track(inside_id)["folder_id"] == root_id
    assert library.track(outside_id)["folder_id"] == root_id
    assert library.count_tracks() == 2
    library.close()


def test_remove_parent_folder_keeps_tracks_of_the_nested_root(tmp_path: Path) -> None:
    library = _library(tmp_path)
    music = tmp_path / "Music"
    nested = music / "ximora"
    nested.mkdir(parents=True)
    inside = nested / "a.mp3"
    inside.write_bytes(b"x")
    outside = music / "b.mp3"
    outside.write_bytes(b"x")
    root_id = library.add_folder(music)
    nested_id = library.add_folder(nested)
    inside_id = library.upsert_track(path=str(inside), title="A", folder_id=root_id)
    outside_id = library.upsert_track(path=str(outside), title="B", folder_id=root_id)

    removed = library.remove_folder(root_id)

    assert removed == 1
    assert library.track(outside_id) is None
    assert library.track(inside_id)["folder_id"] == nested_id
    library.close()


def test_albums_pick_the_first_track_cover_in_order(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/b.mp3", title="B", artist="A", album="X", track_no=2, cover_hash="zzz")
    first = library.upsert_track(
        path="C:/m/a.mp3", title="A", artist="A", album="X", track_no=1, cover_hash="aaa"
    )

    album = library.albums()[0]

    assert album["cover_hash"] == "aaa"
    assert album["cover_track_id"] == first
    library.close()


def test_albums_fall_back_to_the_first_covered_track(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/a.mp3", title="A", artist="A", album="X", track_no=1)
    covered = library.upsert_track(
        path="C:/m/b.mp3", title="B", artist="A", album="X", track_no=2, cover_hash="zzz"
    )

    album = library.albums()[0]

    assert album["cover_hash"] == "zzz"
    assert album["cover_track_id"] == covered
    library.close()


def test_settings_with_prefix_filters_keys(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.set_setting("ui.lyricsVisible", "0")
    library.set_setting("ui.autoLyrics", "1")
    library.set_setting("genius_token", "secret")

    prefs = library.settings_with_prefix("ui.")

    assert prefs == {"ui.lyricsVisible": "0", "ui.autoLyrics": "1"}
    library.close()


def test_album_tracks_fall_back_when_album_artist_is_empty(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/a.mp3", title="One", artist="CODE10", album="DEMOVERSION")
    library.upsert_track(path="C:/m/b.mp3", title="Two", artist="CODE10", album="DEMOVERSION")

    assert len(library.album_tracks("DEMOVERSION", "CODE10")) == 2
    assert len(library.album_tracks("DEMOVERSION")) == 2
    library.close()


def test_album_tracks_keep_artist_filter_when_it_matches(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(
        path="C:/m/a.mp3", title="One", artist="A", album="Shared", album_artist="A"
    )
    library.upsert_track(
        path="C:/m/b.mp3", title="Two", artist="B", album="Shared", album_artist="B"
    )

    rows = library.album_tracks("Shared", "A")

    assert [row["title"] for row in rows] == ["One"]
    library.close()


def test_schema_creates_new_tables_in_existing_databases(tmp_path: Path) -> None:
    import sqlite3

    database = tmp_path / "library.db"
    library = Library(database)
    library.upsert_track(path="C:/m/a.mp3", title="A", album="Demo")
    library.close()

    connection = sqlite3.connect(database)
    connection.execute("DROP TABLE album_covers")
    connection.commit()
    connection.close()

    reopened = Library(database)

    reopened.set_album_cover("Demo", "hash")
    assert reopened.album_cover("Demo") == "hash"
    reopened.close()


def test_album_cover_override_wins_over_file_art(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/a.mp3", title="A", artist="X", album="Demo", cover_hash="file")

    library.set_album_cover("demo", "custom")
    album = library.albums()[0]
    assert album["cover_hash"] == "custom"
    assert album["custom_cover"] is True
    assert library.album_cover("DEMO") == "custom"

    library.remove_album_cover("DEMO")
    album = library.albums()[0]
    assert album["cover_hash"] == "file"
    assert album["custom_cover"] is False
    assert library.album_cover("Demo") is None
    library.close()


def test_clear_lyrics_removes_every_text(tmp_path: Path) -> None:
    library = _library(tmp_path)
    first = library.upsert_track(path="C:/m/a.mp3", title="A")
    second = library.upsert_track(path="C:/m/b.mp3", title="B")
    library.set_lyrics(first, plain="one", source="lrclib")
    library.set_lyrics(second, plain="two", source="manual")

    assert library.count_lyrics() == 2
    assert library.clear_lyrics() == 2
    assert library.count_lyrics() == 0
    assert library.lyrics(first) is None
    library.close()


def test_lyrics_miss_round_trip(tmp_path: Path) -> None:
    library = _library(tmp_path)
    track_id = library.upsert_track(path="C:/m/a.mp3", title="A")

    assert library.lyrics_miss(track_id) is False
    library.mark_lyrics_miss(track_id)
    assert library.lyrics_miss(track_id) is True
    assert library.lyrics_miss(track_id, max_age=0) is False
    library.clear_lyrics_miss(track_id)
    assert library.lyrics_miss(track_id) is False
    library.close()


def test_lyrics_bytes_counts_the_text(tmp_path: Path) -> None:
    library = _library(tmp_path)
    track_id = library.upsert_track(path="C:/m/a.mp3", title="A")
    assert library.lyrics_bytes() == 0

    library.set_lyrics(track_id, plain="abcd", synced="[00:01.00] abcd")
    expected = len("abcd".encode()) + len("[00:01.00] abcd".encode())

    assert library.lyrics_bytes() == expected
    library.close()


def test_duplicate_groups_cluster_by_title_and_duration(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/a.mp3", title="Song", artist="A", duration=100)
    library.upsert_track(path="C:/m/b.mp3", title="Song", artist="A", duration=101)
    library.upsert_track(path="C:/m/c.mp3", title="Song", artist="A", duration=140)
    library.upsert_track(path="C:/m/d.mp3", title="Other", artist="A", duration=100)

    groups = library.duplicate_groups()

    assert len(groups) == 1
    assert [track["path"] for track in groups[0]["tracks"]] == ["C:/m/a.mp3", "C:/m/b.mp3"]
    library.close()


def test_reorder_playlist_moves_a_row(tmp_path: Path) -> None:
    library = _library(tmp_path)
    first = library.upsert_track(path="C:/m/a.mp3", title="A")
    second = library.upsert_track(path="C:/m/b.mp3", title="B")
    third = library.upsert_track(path="C:/m/c.mp3", title="C")
    playlist = library.create_playlist("List")
    for track_id in (first, second, third):
        library.add_to_playlist(playlist, track_id)

    assert library.reorder_playlist(playlist, 0, 2) is True
    assert [track["title"] for track in library.playlist_tracks(playlist)] == ["B", "C", "A"]
    assert library.reorder_playlist(playlist, 9, 0) is False
    assert library.reorder_playlist(playlist, 1, 1) is False
    library.close()


def test_video_url_is_saved_and_survives_reopen(tmp_path: Path) -> None:
    database = tmp_path / "library.db"
    library = Library(database)
    track_id = library.upsert_track(path="C:/m/a.mp3", title="A")
    assert library.track(track_id)["video_url"] == ""

    library.set_video_url(track_id, " https://youtu.be/dQw4w9WgXcQ ", 12.5)
    library.close()

    reopened = Library(database)
    assert reopened.track(track_id)["video_url"] == "https://youtu.be/dQw4w9WgXcQ"
    assert reopened.track(track_id)["video_offset"] == 12.5
    reopened.close()


def test_schema_adds_video_url_to_existing_databases(tmp_path: Path) -> None:
    import sqlite3

    database = tmp_path / "library.db"
    library = Library(database)
    library.upsert_track(path="C:/m/a.mp3", title="A")
    library.close()

    connection = sqlite3.connect(database)
    connection.execute("ALTER TABLE tracks DROP COLUMN video_url")
    connection.commit()
    connection.close()

    reopened = Library(database)
    assert "video_url" in dict(reopened.track(1))
    reopened.close()


def test_prune_missing_drops_deleted_files(tmp_path: Path) -> None:
    library = _library(tmp_path)
    gone = tmp_path / "gone.mp3"
    gone.write_bytes(b"x")
    kept = tmp_path / "kept.mp3"
    kept.write_bytes(b"x")
    gone_id = library.upsert_track(path=str(gone), title="Gone")
    library.upsert_track(path=str(kept), title="Kept")

    gone.unlink()

    assert library.prune_missing() == 1
    assert library.track(gone_id) is None
    assert library.count_tracks() == 1
    library.close()


def test_delete_tracks_by_path(tmp_path: Path) -> None:
    library = _library(tmp_path)
    library.upsert_track(path="C:/m/1.mp3", title="One")
    library.upsert_track(path="C:/m/2.mp3", title="Two")

    removed = library.delete_tracks(["C:/m/1.mp3"])

    assert removed == 1
    assert library.count_tracks() == 1
    library.close()


def test_daily_mix_is_stable_and_caps_artists(tmp_path: Path) -> None:
    library = _library(tmp_path)
    for index in range(8):
        library.upsert_track(
            path=f"C:/m/same{index}.mp3", title=f"Same {index}", artist="Same", duration=5
        )
    for index in range(4):
        library.upsert_track(
            path=f"C:/m/other{index}.mp3", title=f"Other {index}", artist=f"Other {index}", duration=5
        )

    first = library.daily_mix(8)
    second = library.daily_mix(8)

    assert [track["id"] for track in first] == [track["id"] for track in second]
    assert len([track for track in first if track["artist"] == "Same"]) == 2
    library.close()
