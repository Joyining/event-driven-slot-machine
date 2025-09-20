
const countdown = ({
    seconds,
    onTimeOut = () => {},
    onTick = () => {},
}) => {
  let remaining = seconds;
  const timer = setInterval(() => {
    onTick(`${remaining} seconds remaining...`);

    remaining--;

    if (remaining <= 0) {
      console.log('⏰ Time up!');
      clearInterval(timer);
      onTimeOut();
    }
  }, 1000);
};

const start = () => {
    console.log('Start!');
}

const printLog = (msg) => {
    console.log(msg);
}

// 3 seconds countdown
countdown({
    seconds: 3,
    onTimeOut: start,
    onTick: printLog
});
