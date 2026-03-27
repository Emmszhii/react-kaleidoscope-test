<?php

class UserAccount
{
    public $user_account_aid;
    public $user_account_is_active;
    public $user_account_first_name;
    public $user_account_last_name;
    public $user_account_fullname;
    public $user_account_email;
    public $user_account_new_email;
    public $user_account_role_id;
    public $user_account_profile_id;
    public $user_account_key;
    public $user_account_password;
    public $user_account_created;
    public $user_account_datetime;

    public $user_profile_aid;
    public $user_profile_is_active;
    public $user_profile_first_name;
    public $user_profile_middle_name;
    public $user_profile_last_name;
    public $user_profile_fullname;
    public $user_profile_email;
    public $user_profile_created;
    public $user_profile_datetime;

    public $role_code;

    public $connection;
    public $lastInsertedId;

    public $start;
    public $total;
    public $search;

    public $tblRole;
    public $tblUserAccount;
    public $tblUserProfile;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblRole = "kalv1_roles";
        $this->tblUserAccount = "kalv1_user_account";
        $this->tblUserProfile = "kalv1_user_profile";
    }

    // read login
    public function readLogin()
    {
        try {
            $sql = "select ";
            $sql .= "userAccount.user_account_aid, ";
            $sql .= "userAccount.user_account_is_active, ";
            $sql .= "userAccount.user_account_first_name, ";
            $sql .= "userAccount.user_account_last_name, ";
            $sql .= "userAccount.user_account_email, ";
            $sql .= "userAccount.user_account_profile_id, ";
            $sql .= "userAccount.user_account_password, ";
            $sql .= "userProfile.*, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserAccount} as userAccount, ";
            $sql .= "{$this->tblUserProfile} as userProfile, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where userAccount.user_account_role_id = role.role_aid ";
            $sql .= "and userAccount.user_account_profile_id = userProfile.user_profile_aid ";
            $sql .= "and userAccount.user_account_is_active = 1 ";
            $sql .= "and userAccount.user_account_email = :user_account_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_email" => $this->user_account_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read key
    public function readKey()
    {
        try {
            $sql = "select ";
            $sql .= "user_account_key, ";
            $sql .= "user_account_email ";
            $sql .= "from {$this->tblUserAccount} ";
            $sql .= "where user_account_key = :user_account_key ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_key" => $this->user_account_key,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read key for email verification
    public function readKeyChangeEmail()
    {
        try {
            $sql = "select ";
            $sql .= "user_other.user_account_key, ";
            $sql .= "user_other.user_account_first_name, ";
            $sql .= "user_other.user_account_new_email, ";
            $sql .= "role.* ";
            $sql .= "from ";
            $sql .= "{$this->tblUserAccount} as user_other, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user_other.user_account_key = :user_account_key ";
            $sql .= "and user_other.user_account_role_id = role.role_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_key" => $this->user_account_key,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // update for email verification
    public function updateEmailForUser()
    {
        try {
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_email = :user_account_email, ";
            $sql .= "user_account_new_email = '', ";
            $sql .= "user_account_key = '', ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_key = :user_account_key ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_email" => $this->user_account_email,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_key" => $this->user_account_key,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // set password
    public function setPassword()
    {
        try {
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_password = :user_account_password, ";
            $sql .= "user_account_key = '', ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_key  = :user_account_key ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_password" => $this->user_account_password,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_key" => $this->user_account_key,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // reset password
    public function resetPassword()
    {
        try {
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_key = :user_account_key, ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_email  = :user_account_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_key" => $this->user_account_key,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_email" => $this->user_account_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // create
    public function create()
    {
        try {
            $sql = "insert into {$this->tblUserAccount} ";
            $sql .= "( user_account_first_name, ";
            $sql .= "user_account_last_name, ";
            $sql .= "user_account_is_active, ";
            $sql .= "user_account_fullname, ";
            $sql .= "user_account_email, ";
            $sql .= "user_account_role_id, ";
            $sql .= "user_account_profile_id, ";
            $sql .= "user_account_key, ";
            $sql .= "user_account_created, ";
            $sql .= "user_account_datetime ) values ( ";
            $sql .= ":user_account_first_name, ";
            $sql .= ":user_account_last_name, ";
            $sql .= ":user_account_is_active, ";
            $sql .= ":user_account_fullname, ";
            $sql .= ":user_account_email, ";
            $sql .= ":user_account_role_id, ";
            $sql .= ":user_account_profile_id, ";
            $sql .= ":user_account_key, ";
            $sql .= ":user_account_created, ";
            $sql .= ":user_account_datetime ) ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_first_name" => $this->user_account_first_name,
                "user_account_last_name" => $this->user_account_last_name,
                "user_account_is_active" => $this->user_account_is_active,
                "user_account_fullname" => $this->user_account_fullname,
                "user_account_email" => $this->user_account_email,
                "user_account_role_id" => $this->user_account_role_id,
                "user_account_profile_id" => $this->user_account_profile_id,
                "user_account_key" => $this->user_account_key,
                "user_account_created" => $this->user_account_created,
                "user_account_datetime" => $this->user_account_datetime,
            ]);
            $this->lastInsertedId = $this->connection->lastInsertId();
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // createProfile
    public function createProfile()
    {
        try {
            $sql = "insert into {$this->tblUserProfile} ";
            $sql .= "( user_profile_first_name, ";
            $sql .= "user_profile_last_name, ";
            $sql .= "user_profile_is_active, ";
            $sql .= "user_profile_email, ";
            $sql .= "user_profile_fullname, ";
            $sql .= "user_profile_created, ";
            $sql .= "user_profile_datetime ) values ( ";
            $sql .= ":user_profile_first_name, ";
            $sql .= ":user_profile_last_name, ";
            $sql .= ":user_profile_is_active, ";
            $sql .= ":user_profile_email, ";
            $sql .= ":user_profile_fullname, ";
            $sql .= ":user_profile_created, ";
            $sql .= ":user_profile_datetime ) ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_profile_first_name" => $this->user_account_first_name,
                "user_profile_last_name" => $this->user_account_last_name,
                "user_profile_is_active" => $this->user_account_is_active,
                "user_profile_email" => $this->user_account_email,
                "user_profile_fullname" => $this->user_account_fullname,
                "user_profile_created" => $this->user_account_created,
                "user_profile_datetime" => $this->user_account_datetime,
            ]);
            $this->lastInsertedId = $this->connection->lastInsertId();
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read all
    public function readAll()
    {
        try {
            $sql = "select ";
            $sql .= "userAccount.user_account_aid, ";
            $sql .= "userAccount.user_account_role_id, ";
            $sql .= "userAccount.user_account_is_active, ";
            $sql .= "userAccount.user_account_first_name, ";
            $sql .= "userAccount.user_account_last_name, ";
            $sql .= "userAccount.user_account_email, ";
            $sql .= "userAccount.user_account_profile_id, ";
            $sql .= "userAccount.user_account_password, ";
            $sql .= "userProfile.*, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserAccount} as userAccount, ";
            $sql .= "{$this->tblUserProfile} as userProfile, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where userAccount.user_account_role_id = role.role_aid ";
            $sql .= "and userAccount.user_account_profile_id = userProfile.user_profile_aid ";
            $sql .= $this->user_account_is_active != "" ? "and user_account_is_active = :user_account_is_active " : " ";
            $sql .= $this->search != "" ? "and ( " : " ";
            $sql .= $this->search != "" ? "user_account_first_name like :user_account_first_name " : " ";
            $sql .= $this->search != "" ? "or user_account_last_name like :user_account_last_name " : " ";
            $sql .= $this->search != "" ? "or user_account_email like :user_account_email " : " ";
            $sql .= $this->search != "" ? "or CONCAT(user_account_first_name,' ',user_account_last_name) like :first_fullname " : " ";
            $sql .= $this->search != "" ? "or CONCAT(user_account_last_name,', ',user_account_first_name) like :last_fullname " : " ";
            $sql .= $this->search != "" ? " ) " : " ";
            $sql .= "order by ";
            $sql .= "userAccount.user_account_is_active desc, ";
            $sql .= "userAccount.user_account_last_name, ";
            $sql .= "userAccount.user_account_first_name, ";
            $sql .= "userAccount.user_account_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                ...$this->user_account_is_active != "" ? ["user_account_is_active" => $this->user_account_is_active] : [],
                ...$this->search != "" ? [
                    "user_account_first_name" => "%{$this->search}%",
                    "user_account_last_name" => "%{$this->search}%",
                    "user_account_email" => "%{$this->search}%",
                    "first_fullname" => "%{$this->search}%",
                    "last_fullname" => "%{$this->search}%",
                ] : [],
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read limit
    public function readLimit()
    {
        try {
            $sql = "select ";
            $sql .= "userAccount.user_account_aid, ";
            $sql .= "userAccount.user_account_role_id, ";
            $sql .= "userAccount.user_account_is_active, ";
            $sql .= "userAccount.user_account_first_name, ";
            $sql .= "userAccount.user_account_last_name, ";
            $sql .= "userAccount.user_account_email, ";
            $sql .= "userAccount.user_account_profile_id, ";
            $sql .= "userAccount.user_account_password, ";
            $sql .= "userProfile.*, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserAccount} as userAccount, ";
            $sql .= "{$this->tblUserProfile} as userProfile, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where userAccount.user_account_role_id = role.role_aid ";
            $sql .= "and userAccount.user_account_profile_id = userProfile.user_profile_aid ";
            $sql .= $this->user_account_is_active != "" ? "and user_account_is_active = :user_account_is_active " : " ";
            $sql .= $this->search != "" ? "and ( " : " ";
            $sql .= $this->search != "" ? "user_account_first_name like :user_account_first_name " : " ";
            $sql .= $this->search != "" ? "or user_account_last_name like :user_account_last_name " : " ";
            $sql .= $this->search != "" ? "or user_account_email like :user_account_email " : " ";
            $sql .= $this->search != "" ? "or CONCAT(user_account_first_name,' ',user_account_last_name) like :first_fullname " : " ";
            $sql .= $this->search != "" ? "or CONCAT(user_account_last_name,', ',user_account_first_name) like :last_fullname " : " ";
            $sql .= $this->search != "" ? " ) " : " ";
            $sql .= "order by ";
            $sql .= "userAccount.user_account_is_active desc, ";
            $sql .= "userAccount.user_account_last_name, ";
            $sql .= "userAccount.user_account_first_name, ";
            $sql .= "userAccount.user_account_email ";
            $sql .= "limit :start, ";
            $sql .= ":total ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "start" => $this->start - 1,
                "total" => $this->total,
                ...$this->user_account_is_active != "" ? ["user_account_is_active" => $this->user_account_is_active] : [],
                ...$this->search != "" ? [
                    "user_account_first_name" => "%{$this->search}%",
                    "user_account_last_name" => "%{$this->search}%",
                    "user_account_email" => "%{$this->search}%",
                    "first_fullname" => "%{$this->search}%",
                    "last_fullname" => "%{$this->search}%",
                ] : [],
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read by id
    public function readById()
    {
        try {
            $sql = "select * from {$this->tblUserAccount} ";
            $sql .= "where user_account_aid = :user_account_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_aid" => $this->user_account_aid,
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
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_first_name = :user_account_first_name, ";
            $sql .= "user_account_last_name = :user_account_last_name, ";
            $sql .= "user_account_fullname = :user_account_fullname, ";
            $sql .= "user_account_role_id = :user_account_role_id, ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_aid  = :user_account_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_first_name" => $this->user_account_first_name,
                "user_account_last_name" => $this->user_account_last_name,
                "user_account_fullname" => $this->user_account_fullname,
                "user_account_role_id" => $this->user_account_role_id,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_aid" => $this->user_account_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // updateProfile
    public function updateProfile()
    {
        try {
            $sql = "update {$this->tblUserProfile} set ";
            $sql .= "user_profile_is_active = :user_profile_is_active, ";
            $sql .= "user_profile_first_name = :user_profile_first_name, ";
            $sql .= "user_profile_last_name = :user_profile_last_name, ";
            $sql .= "user_profile_middle_name = :user_profile_middle_name, ";
            $sql .= "user_profile_email = :user_profile_email, ";
            $sql .= "user_profile_fullname = :user_profile_fullname, ";
            $sql .= "user_profile_datetime = :user_profile_datetime ";
            $sql .= "where user_profile_aid  = :user_profile_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_profile_is_active" => $this->user_profile_is_active,
                "user_profile_first_name" => $this->user_profile_first_name,
                "user_profile_last_name" => $this->user_profile_last_name,
                "user_profile_middle_name" => $this->user_profile_middle_name,
                "user_profile_email" => $this->user_profile_email,
                "user_profile_fullname" => $this->user_profile_fullname,
                "user_profile_datetime" => $this->user_profile_datetime,
                "user_profile_aid" => $this->user_profile_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // update
    public function updateUserKeyAndNewEmail()
    {
        try {
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_key = :user_account_key, ";
            $sql .= "user_account_new_email = :user_account_email, ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_aid  = :user_account_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_key" => $this->user_account_key,
                "user_account_email" => $this->user_account_email,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_aid" => $this->user_account_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // active
    public function active()
    {
        try {
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_is_active = :user_account_is_active, ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_aid = :user_account_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_is_active" => $this->user_account_is_active,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_aid" => $this->user_account_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // activeProfile
    public function activeProfile()
    {
        try {
            $sql = "update {$this->tblUserProfile} set ";
            $sql .= "user_profile_is_active = :user_profile_is_active, ";
            $sql .= "user_profile_datetime = :user_profile_datetime ";
            $sql .= "where user_profile_aid = :user_profile_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_profile_is_active" => $this->user_profile_is_active,
                "user_profile_datetime" => $this->user_profile_datetime,
                "user_profile_aid" => $this->user_profile_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // delete
    public function delete()
    {
        try {
            $sql = "delete from {$this->tblUserAccount} ";
            $sql .= "where user_account_aid = :user_account_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_aid" => $this->user_account_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // deleteProfile
    public function deleteProfile()
    {
        try {
            $sql = "delete from {$this->tblUserProfile} ";
            $sql .= "where user_profile_aid = :user_profile_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_profile_aid" => $this->user_profile_aid,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // validator

    // email
    public function checkEmail()
    {
        try {
            $sql = "select user_account_email from {$this->tblUserAccount} ";
            $sql .= "where user_account_email = :user_account_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_email" => "{$this->user_account_email}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readEmailProfileExist()
    {
        try {
            $sql = "select user.user_account_aid, ";
            $sql .= "user.user_account_is_active, ";
            $sql .= "user.user_account_first_name, ";
            $sql .= "user.user_account_last_name, ";
            $sql .= "user.user_account_email, ";
            $sql .= "user.user_account_profile_id, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserAccount} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_account_role_id = role.role_aid ";
            $sql .= "and user.user_account_email = :user_account_email ";
            $sql .= "and user.user_account_is_active = 1 ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_email" => $this->user_account_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read login
    public function readEmailExist()
    {
        try {
            $sql = "select user.user_account_aid, ";
            $sql .= "user.user_account_is_active, ";
            $sql .= "user.user_account_first_name, ";
            $sql .= "user.user_account_last_name, ";
            $sql .= "user.user_account_email, ";
            $sql .= "user.user_account_profile_id, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserAccount} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_account_role_id = role.role_aid ";
            $sql .= "and user.user_account_email = :user_account_email ";
            $sql .= "and user.user_account_is_active = 1 ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_email" => $this->user_account_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // update for email verification
    public function updatePasswordByEmail()
    {
        try {
            $sql = "update {$this->tblUserAccount} set ";
            $sql .= "user_account_password = :user_account_password, ";
            $sql .= "user_account_datetime = :user_account_datetime ";
            $sql .= "where user_account_email = :user_account_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_account_password" => $this->user_account_password,
                "user_account_datetime" => $this->user_account_datetime,
                "user_account_email" => $this->user_account_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
}
