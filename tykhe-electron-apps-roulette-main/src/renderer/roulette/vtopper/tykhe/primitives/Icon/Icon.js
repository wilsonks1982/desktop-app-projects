import React, { forwardRef } from 'react';
import { cx } from "@emotion/css";

import { func, number, string, bool } from 'prop-types';
import Bowser from '../Bowser/Bowser';
import { Container, ContainerWithoutTheme, disabledClassName, customColorClassName } from './style';

const Icon = forwardRef(function (propsIn, ref) {

  //Reactive Values
  const { svg, size = 24, color, style, map = (x) => { return x }, disabled, noDefaultStyling, className, ...props } = propsIn
  const TagName = noDefaultStyling ? ContainerWithoutTheme : Container;

  // return React.createElement(Bowser, null, function (_ref2) {
  //   var _cx;

  //   var isHandheld = _ref2.isHandheld;
  //   return React.createElement(TagName, _extends({
  //     style: _objectSpread({}, size && {
  //       width: size,
  //       height: size
  //     }, color && {
  //       color: color,
  //       fill: color
  //     }, style),
  //     isHandheld: isHandheld,
  //     innerRef: ref,
  //     dangerouslySetInnerHTML: {
  //       __html: map(svg || '')
  //     },
  //     className: cx((_cx = {}, _defineProperty(_cx, disabledClassName, disabled), _defineProperty(_cx, customColorClassName, color), _cx), className)
  //   }, props));
  // });

  //  //Reactive Rendering Code
  // - decribe UI
  // - that return JSX based a set of dependant values like error, loadGame
  // - Rendering Code must be pure
  return (
    <Bowser>
      {({ isHandheld, }) => (
        <TagName
          style={Object.assign(
            {},
            size && { width: size, height: size },
            color && { color: color, fill: color },
            {...style}
          )
          }
          isHandheld={isHandheld}
          innerRef={ref}
          dangerouslySetInnerHTML={{ __html: map(svg || '') }}
          className={cx({
            [disabledClassName]: disabled,
            [customColorClassName]: color,
            ...className
          })}
          {...props}
        />

      )}
    </Bowser>
  )

});

export default Icon;