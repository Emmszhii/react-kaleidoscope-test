<?php
class OtherUser
{
    public $user_other_aid;
    public $user_other_is_active;
    public $user_other_fname;
    public $user_other_lname;
    public $user_other_email;
    public $user_other_new_email;
    public $user_other_role_id;
    public $user_other_donor_id;
    public $user_other_key;
    public $user_other_password;
    public $user_other_created;
    public $user_other_datetime;

    public $donor_is_active;
    public $donor_first_name;
    public $donor_last_name;
    public $donor_middle_name;
    public $donor_email;
    public $donor_phone;
    public $donor_created;
    public $donor_datetime;

    public $role_code;
    public $connection;
    public $lastInsertedId;

    public $user_other_start;
    public $user_other_total;
    public $user_other_search;

    public $tblUserOther;
    public $tblRole;
    public $tblDonor;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblUserOther = "kalv1_user_other";
        $this->tblRole = "kalv1_roles";
        $this->tblDonor = "kalv1_donor";
    }

    // read login
    public function readLogin()
    {
        try {
            $sql = "select user.user_other_aid, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_password, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and user.user_other_email = :user_other_email ";
            $sql .= "and user.user_other_is_active = 1 ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => $this->user_other_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read login
    public function readLoginDonor()
    {
        try {
            $sql = "select user.user_other_aid, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_password, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and user.user_other_email = :user_other_email ";
            $sql .= "and role.role_code = 'r_is_donor' ";
            $sql .= "and user.user_other_is_active = 1 ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => $this->user_other_email,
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
            $sql = "select user_other_key from {$this->tblUserOther} ";
            $sql .= "where user_other_key = :user_other_key ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_key" => $this->user_other_key,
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
            $sql .= "user_other.user_other_key, ";
            $sql .= "user_other.user_other_fname, ";
            $sql .= "user_other.user_other_new_email, ";
            $sql .= "role.* ";
            $sql .= "from ";
            $sql .= "{$this->tblUserOther} as user_other, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user_other.user_other_key = :user_other_key ";
            $sql .= "and user_other.user_other_role_id = role.role_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_key" => $this->user_other_key,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_email = :user_other_email, ";
            $sql .= "user_other_new_email = '', ";
            $sql .= "user_other_key = '', ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_key = :user_other_key ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => $this->user_other_email,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_key" => $this->user_other_key,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_password = :user_other_password, ";
            $sql .= "user_other_key = '', ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_key  = :user_other_key ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_password" => $this->user_other_password,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_key" => $this->user_other_key,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_key = :user_other_key, ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_email  = :user_other_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_key" => $this->user_other_key,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_email" => $this->user_other_email,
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
            $sql = "insert into {$this->tblUserOther} ";
            $sql .= "( user_other_fname, ";
            $sql .= "user_other_lname, ";
            $sql .= "user_other_is_active, ";
            $sql .= "user_other_email, ";
            $sql .= "user_other_role_id, ";
            $sql .= "user_other_donor_id, ";
            $sql .= "user_other_key, ";
            $sql .= "user_other_created, ";
            $sql .= "user_other_datetime ) values ( ";
            $sql .= ":user_other_fname, ";
            $sql .= ":user_other_lname, ";
            $sql .= ":user_other_is_active, ";
            $sql .= ":user_other_email, ";
            $sql .= ":user_other_role_id, ";
            $sql .= ":user_other_donor_id, ";
            $sql .= ":user_other_key, ";
            $sql .= ":user_other_created, ";
            $sql .= ":user_other_datetime ) ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_fname" => $this->user_other_fname,
                "user_other_lname" => $this->user_other_lname,
                "user_other_is_active" => $this->user_other_is_active,
                "user_other_email" => $this->user_other_email,
                "user_other_role_id" => $this->user_other_role_id,
                "user_other_donor_id" => $this->user_other_donor_id,
                "user_other_key" => $this->user_other_key,
                "user_other_created" => $this->user_other_created,
                "user_other_datetime" => $this->user_other_datetime,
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
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_role_id, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_aid, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "order by ";
            $sql .= "user.user_other_is_active desc, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_email ";
            $query = $this->connection->query($sql);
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
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_role_id, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_aid, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "order by ";
            $sql .= "user.user_other_is_active desc, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_email ";
            $sql .= "limit :start, ";
            $sql .= ":total ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "start" => $this->user_other_start - 1,
                "total" => $this->user_other_total,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read filterStatus
    public function filterByStatus()
    {
        try {
            $sql = "select ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_role_id, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_aid, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and user_other_is_active = :user_other_is_active ";
            $sql .= "order by ";
            $sql .= "user.user_other_is_active desc, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_is_active" => $this->user_other_is_active,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read filterByStatusAndSearch
    public function filterByStatusAndSearch()
    {
        try {
            $sql = "select ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_role_id, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_aid, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and user_other_is_active = :user_other_is_active ";
            $sql .= "and ( ";
            $sql .= "user.user_other_email like :user_other_email ";
            $sql .= "or CONCAT(user.user_other_fname,' ',user.user_other_lname) like :user_other_fullname ";
            $sql .= "or CONCAT(user.user_other_fname,', ',user.user_other_lname) like :user_other_fullname_comma ";
            $sql .= "or CONCAT(user.user_other_lname,', ',user.user_other_fname) like :user_other_fullname_last ";
            $sql .= "or CONCAT(user.user_other_lname,', ',user.user_other_fname) like :user_other_fullname_last_comma ";
            $sql .= " ) ";
            $sql .= "order by ";
            $sql .= "user.user_other_is_active desc, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_is_active" => $this->user_other_is_active,
                "user_other_email" => "%{$this->user_other_search}%",
                "user_other_fullname" => "%{$this->user_other_search}%",
                "user_other_fullname_comma" => "%{$this->user_other_search}%",
                "user_other_fullname_last" => "%{$this->user_other_search}%",
                "user_other_fullname_last_comma" => "%{$this->user_other_search}%",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // search
    public function search()
    {
        try {
            $sql = "select ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_role_id, ";
            $sql .= "user.user_other_donor_id, ";
            $sql .= "user.user_other_aid, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and ( ";
            $sql .= "user.user_other_email like :user_other_email ";
            $sql .= "or CONCAT(user.user_other_fname,' ',user.user_other_lname) like :user_other_fullname ";
            $sql .= "or CONCAT(user.user_other_fname,', ',user.user_other_lname) like :user_other_fullname_comma ";
            $sql .= "or CONCAT(user.user_other_lname,', ',user.user_other_fname) like :user_other_fullname_last ";
            $sql .= "or CONCAT(user.user_other_lname,', ',user.user_other_fname) like :user_other_fullname_last_comma ";
            $sql .= " ) ";
            $sql .= "order by ";
            $sql .= "user.user_other_is_active desc, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => "%{$this->user_other_search}%",
                "user_other_fullname" => "%{$this->user_other_search}%",
                "user_other_fullname_comma" => "%{$this->user_other_search}%",
                "user_other_fullname_last" => "%{$this->user_other_search}%",
                "user_other_fullname_last_comma" => "%{$this->user_other_search}%",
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
            $sql = "select * from {$this->tblUserOther} ";
            $sql .= "where user_other_aid = :user_other_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_aid" => $this->user_other_aid,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_donor_id = :user_other_donor_id, ";
            $sql .= "user_other_fname = :user_other_fname, ";
            $sql .= "user_other_lname = :user_other_lname, ";
            $sql .= "user_other_role_id = :user_other_role_id, ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_aid  = :user_other_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_donor_id" => $this->user_other_donor_id,
                "user_other_fname" => $this->user_other_fname,
                "user_other_lname" => $this->user_other_lname,
                "user_other_role_id" => $this->user_other_role_id,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_aid" => $this->user_other_aid,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_key = :user_other_key, ";
            $sql .= "user_other_new_email = :user_other_email, ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_aid  = :user_other_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_key" => $this->user_other_key,
                "user_other_email" => $this->user_other_email,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_aid" => $this->user_other_aid,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_is_active = :user_other_is_active, ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_aid = :user_other_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_is_active" => $this->user_other_is_active,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_aid" => $this->user_other_aid,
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
            $sql = "delete from {$this->tblUserOther} ";
            $sql .= "where user_other_aid = :user_other_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_aid" => $this->user_other_aid,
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
            $sql = "select user_other_email from {$this->tblUserOther} ";
            $sql .= "where user_other_email = :user_other_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => "{$this->user_other_email}",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function searchActiveDonor()
    {
        try {
            $sqlUsers = "select ";
            $sqlUsers .= "user_other_email ";
            $sqlUsers .= "from ";
            $sqlUsers .= "{$this->tblUserOther} as user ";
            $sqlUsers .= "where donor.donor_aid = user.user_other_donor_id ";

            $sql = "select ";
            $sql .= "donor.*, ";
            $sql .= "CONCAT(donor.donor_last_name,', ',donor.donor_first_name) as donor_fullname ";
            $sql .= "from {$this->tblDonor} as donor ";
            $sql .= "where ";
            $sql .= "donor.donor_is_active = '1' ";
            $sql .= "and ( donor.donor_last_name like :donor_last_name ";
            $sql .= "or donor.donor_first_name like :donor_first_name ";
            $sql .= "or CONCAT(donor.donor_last_name,', ',donor.donor_first_name) like :donor_comma_last_fullname ";
            $sql .= "or CONCAT(donor.donor_first_name,', ',donor.donor_last_name) like :donor_comma_first_fullname ";
            $sql .= "or CONCAT(donor.donor_last_name,' ',donor.donor_first_name) like :donor_last_fullname ";
            $sql .= "or CONCAT(donor.donor_first_name,' ',donor.donor_last_name) like :donor_first_fullname ";
            $sql .= " ) ";
            $sql .= "and NOT EXISTS ({$sqlUsers}) ";
            $sql .= "order by ";
            $sql .= "donor.donor_last_name, ";
            $sql .= "donor.donor_first_name ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "donor_last_name" => "%{$this->user_other_search}%",
                "donor_first_name" => "%{$this->user_other_search}%",
                "donor_comma_last_fullname" => "%{$this->user_other_search}%",
                "donor_comma_first_fullname" => "%{$this->user_other_search}%",
                "donor_last_fullname" => "%{$this->user_other_search}%",
                "donor_first_fullname" => "%{$this->user_other_search}%",
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    public function readDonorById()
    {
        try {
            $sql = "select ";
            $sql .= "* ";
            $sql .= "from {$this->tblDonor} ";
            $sql .= "where ";
            $sql .= "donor_aid = :donor_aid ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "donor_aid" => $this->user_other_donor_id,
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
            $sql = "select user.user_other_aid, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_donor_id, ";
            // $sql .= "user.user_other_password, ";
            $sql .= "role.* ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and user.user_other_email = :user_other_email ";
            $sql .= "and user.user_other_is_active = 1 ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => $this->user_other_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read all
    public function readEmailDonor()
    {
        try {
            $sql = "select user.user_other_aid, ";
            $sql .= "user.user_other_is_active, ";
            $sql .= "user.user_other_fname, ";
            $sql .= "user.user_other_lname, ";
            $sql .= "user.user_other_email, ";
            $sql .= "user.user_other_datetime, ";
            $sql .= "user.user_other_donor_id ";
            $sql .= "from {$this->tblUserOther} as user, ";
            $sql .= "{$this->tblRole} as role ";
            $sql .= "where user.user_other_role_id = role.role_aid ";
            $sql .= "and user.user_other_email = :user_other_email ";
            $sql .= "and role.role_code = 'r_is_donor' ";
            $sql .= "and user.user_other_is_active = 1 ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_email" => $this->user_other_email,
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
            $sql = "update {$this->tblUserOther} set ";
            $sql .= "user_other_password = :user_other_password, ";
            $sql .= "user_other_datetime = :user_other_datetime ";
            $sql .= "where user_other_email = :user_other_email ";
            $query = $this->connection->prepare($sql);
            $query->execute([
                "user_other_password" => $this->user_other_password,
                "user_other_datetime" => $this->user_other_datetime,
                "user_other_email" => $this->user_other_email,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
}
