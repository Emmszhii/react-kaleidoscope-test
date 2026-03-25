import React from "react";

const FilterStatus = ({
  filterData,
  setFilterData,
  setPage,
  statusOptionsArray = [],
}) => {
  const handleChangefilterData = (e) => {
    setFilterData(e.target.value);
    setPage(1);
  };

  const arrayStatus = [
    { text: "All", value: "" },
    { text: "All", value: "1" },
    { text: "All", value: "0" },
    ...statusOptionsArray,
  ];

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
            {arrayStatus.map((item, key) => {
              <option key={key} value={item.value}>
                {item.name}
              </option>;
            })}
          </select>
        </div>
      </div>
    </>
  );
};

export default FilterStatus;
