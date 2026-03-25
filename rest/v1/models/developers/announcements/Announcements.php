<?php

class Announcements
{
    public $announcement_aid;
    public $announcement_is_active;
    public $announcement_title;
    public $announcement_date;
    public $announcement_description;
    public $announcement_created;
    public $announcement_datetime;

    public $connection;
    public $lastInsertedId;

    public $start;
    public $total;
    public $search;

    public $tblAnnouncement;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblAnnouncement = "kalv1_announcement";
    }

    public function create()
    {
        try {
            $sql = "insert into {$this->tblAnnouncement} ";
            $sql .= "( announcement_is_active, ";
            $sql .= "announcement_title, ";
            $sql .= "announcement_date, ";
            $sql .= "announcement_description, ";
            $sql .= "announcement_created, ";
            $sql .= "announcement_datetime ) values ( ";
            $sql .= ":announcement_is_active, ";
            $sql .= ":announcement_title, ";
            $sql .= ":announcement_date, ";
            $sql .= ":announcement_description, ";
            $sql .= ":announcement_created, ";
            $sql .= ":announcement_datetime ) ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_is_active" => $this->announcement_is_active,
                "announcement_title" => $this->announcement_title,
                "announcement_date" => $this->announcement_date,
                "announcement_description" => $this->announcement_description,
                "announcement_created" => $this->announcement_created,
                "announcement_datetime" => $this->announcement_datetime,
            ]);
            $this->lastInsertedId = $this->connection->lastInsertId();
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readAll()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from ";
            $sql .= "{$this->tblAnnouncement} ";
            $sql .= "order by ";
            $sql .= "announcement_date desc, ";
            $sql .= "announcement_title ";
            $query = $this->connection->query($sql);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readLimit()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from ";
            $sql .= "{$this->tblAnnouncement} ";
            $sql .= "order by ";
            $sql .= "announcement_date desc, ";
            $sql .= "announcement_title ";
            $sql .= "limit :start, ";
            $sql .= ":total ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "start" => $this->start - 1,
                "total" => $this->total,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function search()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from ";
            $sql .= "{$this->tblAnnouncement} ";
            $sql .= "where ";
            $sql .= " ( ";
            $sql .= "announcement_title like :announcement_title ";
            $sql .= "or announcement_description like :announcement_description ";
            $sql .= " ) ";
            $sql .= "order by ";
            $sql .= "announcement_date desc, ";
            $sql .= "announcement_title ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_title" => "%{$this->search}%",
                "announcement_description" => "%{$this->search}%",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readById()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from {$this->tblAnnouncement} ";
            $sql .= "where announcement_aid = :announcement_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_aid" => $this->announcement_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // update
    public function update()
    {
        try {
            $sql = "update {$this->tblAnnouncement} set ";
            $sql .= "announcement_title = :announcement_title, ";
            $sql .= "announcement_date = :announcement_date, ";
            $sql .= "announcement_description = :announcement_description, ";
            $sql .= "announcement_is_active = :announcement_is_active, ";
            $sql .= "announcement_datetime = :announcement_datetime ";
            $sql .= "where announcement_aid = :announcement_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_title" => $this->announcement_title,
                "announcement_date" => $this->announcement_date,
                "announcement_description" => $this->announcement_description,
                "announcement_is_active" => $this->announcement_is_active,
                "announcement_datetime" => $this->announcement_datetime,
                "announcement_aid" => $this->announcement_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function active()
    {
        try {
            $sql = "update {$this->tblAnnouncement} set ";
            $sql .= "announcement_is_active = :announcement_is_active, ";
            $sql .= "announcement_datetime = :announcement_datetime ";
            $sql .= "where announcement_aid = :announcement_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_is_active" => $this->announcement_is_active,
                "announcement_datetime" => $this->announcement_datetime,
                "announcement_aid" => $this->announcement_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function delete()
    {
        try {
            $sql = "delete from {$this->tblAnnouncement} ";
            $sql .= "where announcement_aid = :announcement_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_aid" => $this->announcement_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // validator  
    // name
    public function checkName()
    {
        try {
            $sql = "select ";
            $sql .= "announcement_title ";
            $sql .= "from {$this->tblAnnouncement} ";
            $sql .= "where announcement_title = :announcement_title ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "announcement_title" => "{$this->announcement_title}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readAllActive()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from ";
            $sql .= "{$this->tblAnnouncement} ";
            $sql .= "where ";
            $sql .= "announcement_is_active = 1 ";
            $sql .= "order by ";
            $sql .= "announcement_date desc, ";
            $sql .= "announcement_title ";
            $query = $this->connection->query($sql);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
}
