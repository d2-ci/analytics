"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PivotTableColumnHeaderCell = void 0;
var _style = _interopRequireDefault(require("styled-jsx/style"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _react = _interopRequireDefault(require("react"));
var _PivotTableCell = require("./PivotTableCell.js");
var _PivotTableEngineContext = require("./PivotTableEngineContext.js");
var _PivotTableHeaderCell = require("./PivotTableHeaderCell.js");
var _PivotTableSortIcon = require("./PivotTableSortIcon.js");
var _PivotTableStyle = require("./styles/PivotTable.style.js");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const PivotTableColumnHeaderCell = ({
  clippingResult,
  index,
  level,
  onSortByColumn,
  sortBy
}) => {
  var _engine$adaptiveClipp;
  const engine = (0, _PivotTableEngineContext.usePivotTableEngine)();
  const width = (_engine$adaptiveClipp = engine.adaptiveClippingController.columns.sizes[engine.columnMap[index]]) === null || _engine$adaptiveClipp === void 0 ? void 0 : _engine$adaptiveClipp.size;
  const height = engine.adaptiveClippingController.rows.headerSizes[level];
  const isLeafLevel = level === engine.columnDepth - 1;
  const lineCount = engine.adaptiveClippingController.getColumnHeaderRowLineCount(level);
  const isWrappedSpanningHeader = !isLeafLevel && lineCount > 1;
  return /*#__PURE__*/_react.default.createElement(_PivotTableHeaderCell.PivotTableHeaderCell, {
    axisClippingResult: clippingResult.columns,
    index: index,
    level: level,
    getHeader: idx => engine.getColumnHeader(idx),
    showHierarchy: engine.visualization.showHierarchy,
    render: header => {
      const isSortable = isLeafLevel && header.span === 1 && engine.isSortable(index);
      const style = {
        cursor: isSortable ? 'pointer' : 'default',
        width,
        height,
        whiteSpace: isLeafLevel || isWrappedSpanningHeader ? 'pre-line' : 'nowrap'
      };

      /* The row has room for the label of a header with all its
       * columns in view. With some of them clipped the label needs
       * more lines, and these must not make the row any higher. */
      const labelStyle = isWrappedSpanningHeader ? {
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: lineCount,
        maxHeight: lineCount * engine.fontSize
      } : undefined;
      if (engine.options.fixColumnHeaders) {
        style.top = engine.adaptiveClippingController.getColumnHeaderRowOffset(level);
        // left value for the column header cells should be sum of row headers' width when engine.options.fixRowHeaders is true
        style.left = engine.options.fixRowHeaders ? engine.rowHeaderPixelWidth : 0;
      }
      return /*#__PURE__*/_react.default.createElement(_PivotTableCell.PivotTableCell, {
        isHeader: true,
        classes: [header.label && header.label !== 'Total' && header.label !== 'Subtotal' // TODO: Actually look up the column type!
        ? 'column-header' : 'empty-header', {
          'fixed-header': engine.options.fixColumnHeaders,
          'top-edge-header': level === 0
        }],
        colSpan: header.span,
        title: header.label,
        style: style,
        onClick: isSortable ? () => onSortByColumn(index) : undefined
      }, /*#__PURE__*/_react.default.createElement(_style.default, {
        id: _PivotTableStyle.cell.__hash
      }, _PivotTableStyle.cell), /*#__PURE__*/_react.default.createElement("div", {
        className: `jsx-${_PivotTableStyle.cell.__hash}` + " " + "column-header-inner"
      }, /*#__PURE__*/_react.default.createElement("span", {
        "data-test": "visualization-column-header",
        style: {
          ...labelStyle,
          ...header.style
        },
        className: `jsx-${_PivotTableStyle.cell.__hash}` + " " + "column-header-label"
      }, header.label), isSortable ? /*#__PURE__*/_react.default.createElement(_PivotTableSortIcon.PivotTableSortIcon, {
        index: index,
        sortBy: sortBy
      }) : null));
    }
  });
};
exports.PivotTableColumnHeaderCell = PivotTableColumnHeaderCell;
PivotTableColumnHeaderCell.propTypes = {
  clippingResult: _propTypes.default.shape({
    columns: _propTypes.default.object.isRequired
  }).isRequired,
  index: _propTypes.default.number.isRequired,
  level: _propTypes.default.number.isRequired,
  onSortByColumn: _propTypes.default.func.isRequired,
  sortBy: _propTypes.default.shape({
    column: _propTypes.default.number.isRequired,
    order: _propTypes.default.number.isRequired
  })
};