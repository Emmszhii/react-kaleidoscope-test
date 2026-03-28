<?php

class Notifications
{
    public $notifications_aid;
    public $notifications_is_active;
    public $notifications_first_name;
    public $notifications_last_name;
    public $notifications_email;
    public $notifications_created;
    public $notifications_datetime;

    public $connection;
    public $lastInsertedId;

    public $notifications_fullname;
    public $start;
    public $total;
    public $search;

    public $tblNotification;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblNotification = "kalv1_notifications";
    }

    public function create()
    {
        try {
            $sql = "insert into {$this->tblNotification} ";
            $sql .= "( notifications_is_active, ";
            $sql .= "notifications_first_name, ";
            $sql .= "notifications_last_name, ";
            $sql .= "notifications_email, ";
            $sql .= "notifications_created, ";
            $sql .= "notifications_datetime ) values ( ";
            $sql .= ":notifications_is_active, ";
            $sql .= ":notifications_first_name, ";
            $sql .= ":notifications_last_name, ";
            $sql .= ":notifications_email, ";
            $sql .= ":notifications_created, ";
            $sql .= ":notifications_datetime ) ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_is_active" => $this->notifications_is_active,
                "notifications_first_name" => $this->notifications_first_name,
                "notifications_last_name" => $this->notifications_last_name,
                "notifications_email" => $this->notifications_email,
                "notifications_created" => $this->notifications_created,
                "notifications_datetime" => $this->notifications_datetime,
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
            $sql .= "*, ";
            $sql .= "CONCAT(notifications_last_name,', ',notifications_first_name) as notifications_fullname, ";
            $sql .= "CONCAT(notifications_first_name,' ',notifications_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where true ";
            $sql .= $this->notifications_is_active != "" ? "and notifications_is_active = :notifications_is_active " : " ";
            $sql .= $this->search != "" ? "and ( " : " ";
            $sql .= $this->search != "" ? "notifications_first_name like :notifications_first_name " : " ";
            $sql .= $this->search != "" ? "or notifications_last_name like :notifications_last_name " : " ";
            $sql .= $this->search != "" ? "or notifications_email like :notifications_email " : " ";
            $sql .= $this->search != "" ? "or CONCAT(notifications_first_name,' ',notifications_last_name) like :first_fullname " : " ";
            $sql .= $this->search != "" ? "or CONCAT(notifications_last_name,', ',notifications_first_name) like :last_fullname " : " ";
            $sql .= $this->search != "" ? " ) " : " ";
            $sql .= "order by notifications_is_active desc, ";
            $sql .= "CONCAT(notifications_last_name, ', ', notifications_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                ...$this->notifications_is_active != "" ? ["notifications_is_active" => $this->notifications_is_active] : [],
                ...$this->search != "" ? [
                    "notifications_first_name" => "%{$this->search}%",
                    "notifications_last_name" => "%{$this->search}%",
                    "notifications_email" => "%{$this->search}%",
                    "first_fullname" => "%{$this->search}%",
                    "last_fullname" => "%{$this->search}%",
                ] : [],
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readLimit()
    {
        try {
            $sql = "select ";
            $sql .= "*, ";
            $sql .= "CONCAT(notifications_last_name,', ',notifications_first_name) as notifications_fullname, ";
            $sql .= "CONCAT(notifications_first_name,' ',notifications_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where true ";
            $sql .= $this->notifications_is_active != "" ? "and notifications_is_active = :notifications_is_active " : " ";
            $sql .= $this->search != "" ? "and ( " : " ";
            $sql .= $this->search != "" ? "notifications_first_name like :notifications_first_name " : " ";
            $sql .= $this->search != "" ? "or notifications_last_name like :notifications_last_name " : " ";
            $sql .= $this->search != "" ? "or notifications_email like :notifications_email " : " ";
            $sql .= $this->search != "" ? "or CONCAT(notifications_first_name,' ',notifications_last_name) like :first_fullname " : " ";
            $sql .= $this->search != "" ? "or CONCAT(notifications_last_name,', ',notifications_first_name) like :last_fullname " : " ";
            $sql .= $this->search != "" ? " ) " : " ";
            $sql .= "order by notifications_is_active desc, ";
            $sql .= "CONCAT(notifications_last_name, ', ', notifications_first_name) asc ";
            $sql .= "limit :start, ";
            $sql .= ":total ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "start" => $this->start - 1,
                "total" => $this->total,
                ...$this->notifications_is_active != "" ? ["notifications_is_active" => $this->notifications_is_active] : [],
                ...$this->search != "" ? [
                    "notifications_first_name" => "%{$this->search}%",
                    "notifications_last_name" => "%{$this->search}%",
                    "notifications_email" => "%{$this->search}%",
                    "first_fullname" => "%{$this->search}%",
                    "last_fullname" => "%{$this->search}%",
                ] : [],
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
            $sql .= "*, ";
            $sql .= "CONCAT(notifications_last_name,', ',notifications_first_name) as notifications_fullname, ";
            $sql .= "CONCAT(notifications_first_name,' ',notifications_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where notifications_aid = :notifications_aid ";
            $sql .= "order by notifications_is_active desc, ";
            $sql .= "CONCAT(notifications_last_name, ', ', notifications_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_aid" => $this->notifications_aid,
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
            $sql = "update {$this->tblNotification} set ";
            $sql .= "notifications_first_name = :notifications_first_name, ";
            $sql .= "notifications_last_name = :notifications_last_name, ";
            $sql .= "notifications_email = :notifications_email, ";
            $sql .= "notifications_datetime = :notifications_datetime ";
            $sql .= "where notifications_aid = :notifications_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_first_name" => $this->notifications_first_name,
                "notifications_last_name" => $this->notifications_last_name,
                "notifications_email" => $this->notifications_email,
                "notifications_datetime" => $this->notifications_datetime,
                "notifications_aid" => $this->notifications_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function active()
    {
        try {
            $sql = "update {$this->tblNotification} set ";
            $sql .= "notifications_is_active = :notifications_is_active, ";
            $sql .= "notifications_datetime = :notifications_datetime ";
            $sql .= "where notifications_aid = :notifications_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_is_active" => $this->notifications_is_active,
                "notifications_datetime" => $this->notifications_datetime,
                "notifications_aid" => $this->notifications_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function delete()
    {
        try {
            $sql = "delete from {$this->tblNotification} ";
            $sql .= "where notifications_aid = :notifications_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_aid" => $this->notifications_aid,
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
            $sql .= "CONCAT(notifications_last_name,', ',notifications_first_name) as notifications_fullname, ";
            $sql .= "CONCAT(notifications_first_name,' ',notifications_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where CONCAT(notifications_first_name,', ',notifications_last_name) = :notifications_fullname ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_fullname" => "{$this->notifications_fullname}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
    // email
    public function checkEmail()
    {
        try {
            $sql = "select ";
            $sql .= "notifications_email ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where notifications_email = :notifications_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notifications_email" => "{$this->notifications_email}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
}
