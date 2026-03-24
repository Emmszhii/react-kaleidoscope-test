<?php

class Notifications
{
    public $notification_aid;
    public $notification_is_active;
    public $notification_purpose;
    public $notification_first_name;
    public $notification_last_name;
    public $notification_email;
    public $notification_created;
    public $notification_updated;

    public $connection;
    public $lastInsertedId;

    public $notification_fullname;
    public $column_start;
    public $column_total;
    public $column_search;

    public $tblNotification;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblNotification = "wfsv1_notification";
    }

    public function create()
    {
        try {
            $sql = "insert into {$this->tblNotification} ";
            $sql .= "( notification_is_active, ";
            $sql .= "notification_first_name, ";
            $sql .= "notification_last_name, ";
            $sql .= "notification_purpose, ";
            $sql .= "notification_email, ";
            $sql .= "notification_created, ";
            $sql .= "notification_updated ) values ( ";
            $sql .= ":notification_is_active, ";
            $sql .= ":notification_first_name, ";
            $sql .= ":notification_last_name, ";
            $sql .= ":notification_purpose, ";
            $sql .= ":notification_email, ";
            $sql .= ":notification_created, ";
            $sql .= ":notification_updated ) ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_is_active" => $this->notification_is_active,
                "notification_first_name" => $this->notification_first_name,
                "notification_last_name" => $this->notification_last_name,
                "notification_purpose" => $this->notification_purpose,
                "notification_email" => $this->notification_email,
                "notification_created" => $this->notification_created,
                "notification_updated" => $this->notification_updated,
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
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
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
            $sql .= "*, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
            $sql .= "limit :start, ";
            $sql .= ":total ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "start" => $this->column_start - 1,
                "total" => $this->column_total,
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
            $sql .= "*, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where ( notification_last_name like :notification_last_name ";
            $sql .= "or notification_first_name like :notification_first_name ";
            $sql .= "or notification_purpose like :notification_purpose ";
            $sql .= "or notification_email like :notification_email ";
            $sql .= "or CONCAT(notification_last_name, ', ', notification_first_name) like :notification_fullname ";
            $sql .= "or CONCAT(notification_first_name, ' ', notification_last_name) like :fullname ";
            $sql .= ") ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_last_name" => "%{$this->column_search}%",
                "notification_first_name" => "%{$this->column_search}%",
                "notification_fullname" => "%{$this->column_search}%",
                "fullname" => "%{$this->column_search}%",
                "notification_purpose" => "%{$this->column_search}%",
                "notification_email" => "%{$this->column_search}%",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function searchChildren()
    {
        try {
            $sql = "select ";
            $sql .= "*, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where ( notification_last_name like :notification_last_name ";
            $sql .= "or notification_first_name like :notification_first_name ";
            $sql .= "or notification_purpose like :notification_purpose ";
            $sql .= "or notification_email like :notification_email ";
            $sql .= "or CONCAT(notification_last_name, ', ', notification_first_name) like :notification_fullname ";
            $sql .= "or CONCAT(notification_first_name, ' ', notification_last_name) like :fullname ";
            $sql .= ") ";
            $sql .= "and notification_is_active = '1' ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_last_name" => "%{$this->column_search}%",
                "notification_first_name" => "%{$this->column_search}%",
                "notification_fullname" => "%{$this->column_search}%",
                "fullname" => "%{$this->column_search}%",
                "notification_purpose" => "%{$this->column_search}%",
                "notification_email" => "%{$this->column_search}%",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function filterByStatus()
    {
        try {
            $sql = "select ";
            $sql .= "*, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where notification_is_active = :notification_is_active ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_is_active" => $this->notification_is_active,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function filterByStatusAndSearch()
    {
        try {
            $sql = "select ";
            $sql .= "*, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where notification_is_active = :notification_is_active ";
            $sql .= "and ( notification_last_name like :notification_last_name ";
            $sql .= "or notification_first_name like :notification_first_name ";
            $sql .= "or notification_purpose like :notification_purpose ";
            $sql .= "or notification_email like :notification_email ";
            $sql .= "or CONCAT(notification_last_name, ', ', notification_first_name) like :notification_fullname ";
            $sql .= ") ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_last_name" => "%{$this->column_search}%",
                "notification_first_name" => "%{$this->column_search}%",
                "notification_fullname" => "%{$this->column_search}%",
                "notification_purpose" => "%{$this->column_search}%",
                "notification_email" => "%{$this->column_search}%",
                "notification_is_active" => $this->notification_is_active,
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
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where notification_aid = :notification_aid ";
            $sql .= "order by notification_is_active desc, ";
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) asc ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_aid" => $this->notification_aid,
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
            $sql .= "notification_first_name = :notification_first_name, ";
            $sql .= "notification_last_name = :notification_last_name, ";
            $sql .= "notification_purpose = :notification_purpose, ";
            $sql .= "notification_email = :notification_email, ";
            $sql .= "notification_updated = :notification_updated ";
            $sql .= "where notification_aid = :notification_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_first_name" => $this->notification_first_name,
                "notification_last_name" => $this->notification_last_name,
                "notification_purpose" => $this->notification_purpose,
                "notification_email" => $this->notification_email,
                "notification_updated" => $this->notification_updated,
                "notification_aid" => $this->notification_aid,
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
            $sql .= "notification_is_active = :notification_is_active, ";
            $sql .= "notification_updated = :notification_updated ";
            $sql .= "where notification_aid = :notification_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_is_active" => $this->notification_is_active,
                "notification_updated" => $this->notification_updated,
                "notification_aid" => $this->notification_aid,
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
            $sql .= "where notification_aid = :notification_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_aid" => $this->notification_aid,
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
            $sql .= "CONCAT(notification_last_name, ', ', notification_first_name) as notification_fullname, ";
            $sql .= "CONCAT(notification_first_name, ' ', notification_last_name) as fullname ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where CONCAT(notification_last_name, ', ', notification_first_name) = :notification_fullname ";
            $sql .= "and notification_purpose = :notification_purpose ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_fullname" => "{$this->notification_fullname}",
                "notification_purpose" => "{$this->notification_purpose}",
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
            $sql .= "notification_email ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where notification_email = :notification_email ";
            $sql .= "and notification_purpose = :notification_purpose ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_email" => "{$this->notification_email}",
                "notification_purpose" => "{$this->notification_purpose}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readByPurpose()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from {$this->tblNotification} ";
            $sql .= "where ";
            $sql .= "notification_is_active = 1 ";
            $sql .= "and notification_purpose = :notification_purpose ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "notification_purpose" => "{$this->notification_purpose}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
}
