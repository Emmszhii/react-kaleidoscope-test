import React from "react";

const FilterStatus = ({
  filterData,
  setFilterData,
  setIsFilter = null,
  setPage,
}) => {
  const handleChangefilterData = (e) => {
    setFilterData(e.target.value);
    if (setIsFilter) setIsFilter(false);
    if (setIsFilter && e.target.value !== "all") {
      setIsFilter(true);
    }
    setPage(1);
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <div className="relative w-28 ">
          <label>Status</label>
          <select
            name="status"
            value={filterData}
            onChange={(e) => handleChangefilterData(e)}
            className="text-xs py-0 h-8 "
          >
            <option value="all">All</option>
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default FilterStatus;
