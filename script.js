const timeNode = document.querySelector("#local-time");

function updateLocalTime() {
  const formatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  timeNode.textContent = `${formatter.format(new Date())} IST`;
}

updateLocalTime();
setInterval(updateLocalTime, 30_000);
