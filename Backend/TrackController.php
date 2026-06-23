<?php

require_once 'Database.php';

class TrackController
{
    private PDO $db;

    public function __construct()
    {
        $database   = new Database();
        $this->db   = $database->connect();
    }

    public function getAllTracks(): array
    {
        $stmt = $this->db->prepare("
            SELECT
                t.id,
                t.title,
                u.username  AS artist,
                t.audio_url,
                t.stream_count
            FROM  tracks t
            JOIN  users  u ON t.creator_id = u.id
            ORDER BY t.stream_count DESC
        ");

        $stmt->execute();
        return $stmt->fetchAll();
    }

    public function incrementStreamCount(int $trackId): bool
    {
        $stmt = $this->db->prepare(
            "UPDATE tracks SET stream_count = stream_count + 1 WHERE id = :id"
        );

        $stmt->execute([':id' => $trackId]);
        return $stmt->rowCount() > 0;
    }
}
