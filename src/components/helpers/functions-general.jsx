import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { Link } from "react-router-dom";

// LOCALHOST
// export const devNavUrl = "/portal";
// export const urlPath = `http://localhost/react-vite/react-kaleidoscope/${devNavUrl}`;
// export const apiVersion = `/v1`;

// PRODUCTION
export const devNavUrl = "/portal";
export const urlPath = `https://demo.groupoptix.com/${devNavUrl}`;
export const apiVersion = `/v1`;

export const devApiUrl = `${urlPath}/rest`;
export const devBaseImgUrl = `${urlPath}/img`;
export const devBaseUrl = `${urlPath}`;

// dev key
export const devKey =
  "$2a$12$5obsBD1n0We9BIAM01RJy.4F0t4W2KmMPJppAur2eY1tmpG4y87vO";

// console log values
export const consoleLog = (values, param2 = null) => {
  console.log(values, param2);
};

// Copyright year
export const copyrightYear = () => {
  return getDateNow().split("-")[0];
};

// format the numbers separated by comma
export const numberWithCommas = (x) => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// format the numbers separated by comma
export const numberWithCommasToFixed = (item, x) => {
  let result = "0.00";

  if (typeof item !== "undefined" && item !== "") {
    result = numberWithCommas(Number(item).toFixed(x));
  }
  return result;
};

// format the numbers separated by comma
export const isEmptyItem = (item, x = "") => {
  let result = x;

  if (typeof item !== "undefined" && item !== "") {
    result = item;
  }
  return result;
};

export const isNumberEmptyItem = (item, x = "", decimal = 0) => {
  let result = x;

  if (!isNaN(item) && item !== "" && item !== null) {
    result = Number(item).toFixed(Number(decimal));
  }
  return result;
};

// format the numbers separated by comma
export const isDefaultEmpty = (item, newItem = "", x = "") => {
  let result = x;

  if (typeof item !== "undefined" && item !== "") {
    result = newItem;
  }
  return result;
};

// get the url id parameter
export const getUrlParam = (id) => {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  // const param = urlParams.get(id);
  // return param;
  return urlParams;
};

// storage after login
export function setStorageRoute(jwt) {
  localStorage.setItem("wfstoken", JSON.stringify({ token: jwt }));
}

// formatting date
export const computedAge = (dateVal) => {
  let result = "--";
  let currentDate = new Date();
  let bday = new Date(dateVal);

  if (typeof dateVal !== "undefined" && dateVal !== "") {
    const birthYear = bday.getFullYear();
    const year = currentDate.getFullYear();
    return `${year - birthYear}`;
  }

  return result;
};

// export const formatDate = (dateVal) => {
//   let result = "";
//   if (typeof dateVal !== "undefined" && dateVal !== "") {
//     const d = new Date(dateVal);
//     const year = d.getFullYear();
//     const month = d.getMonth();
//     const date = d.getDate();
//     const day = d.getDay();
//     const months = [
//       "Jan",
//       "Feb",
//       "Mar",
//       "Apr",
//       "May",
//       "Jun",
//       "Jul",
//       "Aug",
//       "Sep",
//       "Oct",
//       "Nov",
//       "Dec",
//     ];
//     const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

//     // return `${days[day]} ${months[month]} ${date}, ${year}`;
//     // return `${days[day]}, ${months[month]} ${date}`;
//     return `${months[month]} ${date}, ${year}`;
//     // return `${months[month]}. ${date}, ${year}`;
//     // return `${date} `;
//   }
//   return result;
// };

export const formatDate = (dateVal, val = "", format = "") => {
  const formatedDate = val;
  if (typeof dateVal !== "undefined" && dateVal !== "") {
    // formatting date
    const event = new Date(dateVal);

    return event.toLocaleString("en", options(format));
  }
  return formatedDate;
};

// formatting date and time
export const options = (format = "") => {
  let options = {
    timeZone: setTimeZone,
    month: "long",
    day: "numeric",
    year: "numeric",
  };
  if (format == "month-year-no-tz") {
    options = {
      month: "short",
      year: "numeric",
    };
  }
  if (format == "long-date-no-tz") {
    options = {
      month: "long",
      day: "numeric",
      year: "numeric",
    };
  }
  if (format == "short-date-no-tz") {
    options = {
      month: "short",
      day: "numeric",
      year: "numeric",
    };
  }
  if (format == "year-no-tz") {
    options = {
      year: "numeric",
    };
  }
  if (format == "numeric-date") {
    options = {
      timeZone: setTimeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
    };
  }

  return options;
};

// formatting date and time
export const formatDateTime = (dateVal) => {
  const d = new Date(dateVal);
  const year = d.getFullYear();
  const month = d.getMonth();
  const date = d.getDate();
  const day = d.getDay();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const hour = d.getHours();
  const minute = d.getMinutes();
  const hourFormatted = hour % 12 || 12; // hour returned in 24 hour format
  const minuteFormatted = minute < 10 ? "0" + minute : minute;
  const morning = hour < 12 ? "AM" : "PM";

  return `${days[day]} ${months[month]} ${date}, ${year}${
    `${hourFormatted}:${minuteFormatted} ${morning}` === "12:00 AM"
      ? ""
      : `, ${hourFormatted}:${minuteFormatted} ${morning}`
  } `;
};

// get focus on a button
export const GetFocus = (id) => {
  React.useEffect(() => {
    const obj = document.getElementById(id);
    obj.focus();
  }, []);
};

// get user type
export const getUserType = () => {
  const { store } = React.useContext(StoreContext);

  let link = `${devNavUrl}/${store.credentials?.data?.role_name?.toLowerCase()}`;

  return link;
};

export const getDateNow = () => {
  return new Date(new Date().toString().split("GMT")[0] + " UTC")
    .toISOString()
    .split("T")[0];
};

export const handleEscape = (handleClose) => {
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.keyCode === 27) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  });
};

// fetch for uploading photo or file
export const fetchFormData = (url, fd = {}) => {
  const data = fetch(url, {
    method: "post",
    body: fd,
  })
    .then((res) => res.json())
    .catch((error) => {
      console.error(error + " api endpoint error");
    });
  return data;
};

export const getPageLink = (link = "", path = "", title = "") => {
  return (
    <>
      <Link to={`${link}/${path}`} className="w-full">
        <div className="flex items-center justify-between py-2 pr-5 hover:bg-primary/5">
          <div>
            <span className="font-semibold">{title}</span>
          </div>
          {/* <SlArrowRight className="inline h-3 w-3" /> */}
        </div>
      </Link>
    </>
  );
};

export const formatCard = (input) => {
  const lastFourDigits = input.slice(-4);
  const maskedPart = input
    .slice(0, input.length - 4)
    .replace(/([a-zA-Z0-9])/g, "*");
  const maskedWithSpaces = maskedPart.replace(/(.{4})/g, "$1 ");

  return maskedWithSpaces + lastFourDigits;
};

export const formatCardSpaces = (value) => {
  var v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
  var matches = v.match(/\d{4,16}/g);
  var match = (matches && matches[0]) || "";
  var parts = [];

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4));
  }

  if (parts.length) {
    return parts.join(" ");
  } else {
    return value;
  }
};

export const convertTimeToDecimal = (hrs, mins, secs = 0) => {
  const h = hrs * (1 / 1);
  const m = mins * (1 / 60);
  const s = secs * (1 / 3600);
  const total = h + m + s;
  return total.toFixed(4);
};

export const getConvertStringToJSONparseData = (jsonString) => {
  let resultArray = [];

  try {
    resultArray = JSON.parse(jsonString);
  } catch (e) {
    // console.log(e);
  }

  return resultArray;
};

export const computeAge = (birthDate) => {
  let newBirthDate = new Date(birthDate).toLocaleString("en", {
    timeZone: setTimeZone,
  });
  let newDateNow = new Date(getDateNow()).toLocaleString("en", {
    timeZone: setTimeZone,
  });

  const dateNow = new Date(newDateNow);
  const primaryBday = new Date(newBirthDate);
  const msPerYear = 1000 * 60 * 60 * 24 * 365.2425;

  const age = Math.floor(
    (dateNow.getTime() - primaryBday.getTime()) / msPerYear,
  );

  return age;
};

export const generateLoremIpsum = (wordCount) => {
  const words =
    "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum".split(
      " ",
    ); //
  let result = [];
  for (let i = 0; i < wordCount; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    result.push(words[randomIndex]);
  }
  return result.join(" ");
};

// Function to calculate the difference
export function calculateCountDown() {
  const difference = +new Date(targetDate) - +new Date();
  let timeLeft = {};

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  } else {
    timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return timeLeft;
}

export function countMonths(startDate, endDate) {
  // Ensure the start date is before the end date
  let monthCount = "0";

  if (isEmptyItem(startDate, "") !== "" && isEmptyItem(endDate, "") !== "") {
    if (startDate > endDate) {
      [startDate, endDate] = [endDate, startDate];
    }

    const startYear = new Date(startDate).getFullYear();
    const endYear = new Date(endDate).getFullYear();
    const startMonth = new Date(startDate).getMonth();
    const endMonth = new Date(endDate).getMonth();

    // Calculate the total number of months difference
    monthCount = (endYear - startYear) * 12 + (endMonth - startMonth);
  }
  return monthCount;
}

export const getRandomInteger = (min, max) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const monthDiff = (date1, date2) => {
  let months;
  months = (date2.getFullYear() - date1.getFullYear()) * 12;
  months += date2.getMonth() - date1.getMonth();

  // Adjust for the day of the month to count only full months
  if (date2.getDate() < date1.getDate()) {
    months--;
  }

  return months;
};
