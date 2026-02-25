import React, { useState, useEffect } from 'react';
import { TimeFormat, TIME_PATTERNS, timeFormatPattern } from '../TimeFormat';
var defaultFormat = "".concat(TIME_PATTERNS.HOURS, ":").concat(TIME_PATTERNS.MINUTES, " ").concat(TIME_PATTERNS.PERIOD);
var UPDATE_INTERVAL = 1000; // ms

/**
 * Component that displays the client time in hours:minutes AM/PM format
 */

const Clock = function Clock({
  format = defaultFormat, 
  children, 
  ...props
}) {

const [timestamp, setTimestamp] = useState(Date.now())

  useEffect(function () {
    var interval = setInterval(function () {
      setTimestamp(Date.now());
    }, UPDATE_INTERVAL);

    return function () {
      return clearInterval(interval);
    };
  }, []);


  return (
    <TimeFormat timestamp={timestamp} format={format} {...props}>
      {children}
    </TimeFormat>
  )
};

Clock.propTypes = {
  format: timeFormatPattern
};
Clock.defaultProps = {
  format: defaultFormat
};
export default Clock;