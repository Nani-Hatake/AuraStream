CREATE DATABASE IF NOT EXISTS streampulse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE streampulse;

CREATE TABLE users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    username    VARCHAR(80)  NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    role        ENUM('listener', 'creator') NOT NULL DEFAULT 'listener',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tracks (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(200) NOT NULL,
    creator_id   INT NOT NULL,
    audio_url    VARCHAR(500) NOT NULL,
    stream_count INT NOT NULL DEFAULT 0,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE playlists (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(200) NOT NULL,
    user_id    INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE playlist_tracks (
    playlist_id INT NOT NULL,
    track_id    INT NOT NULL,
    added_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (playlist_id, track_id),
    FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
    FOREIGN KEY (track_id)    REFERENCES tracks(id)    ON DELETE CASCADE
);

INSERT INTO users (username, email, role) VALUES
    ('nova_beats',    'nova@streampulse.io',    'creator'),
    ('the_lowkeys',   'lowkeys@streampulse.io', 'creator'),
    ('drift_audio',   'drift@streampulse.io',   'creator'),
    ('luna_wave',     'luna@streampulse.io',    'creator'),
    ('alex_listener', 'alex@streampulse.io',    'listener');

INSERT INTO tracks (title, creator_id, audio_url, stream_count) VALUES
    ('Midnight Circuit',   1, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',  4821),
    ('Neon Drift',         1, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',  3104),
    ('Glass Horizon',      2, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',  7299),
    ('Low Signal',         2, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',  2018),
    ('Coastal Static',     3, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',  5530),
    ('Open Field',         3, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',  1247),
    ('Velvet Underground', 4, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',  9873),
    ('Echo Chamber',       4, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',  6614);

INSERT INTO playlists (name, user_id) VALUES
    ('Morning Focus',  5),
    ('Late Night Mix', 1);

INSERT INTO playlist_tracks (playlist_id, track_id) VALUES
    (1, 1), (1, 5), (1, 6),
    (2, 2), (2, 3), (2, 7), (2, 8);
