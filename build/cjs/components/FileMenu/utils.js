"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.supportedFileTypes = exports.preparePayloadForSaveAs = exports.preparePayloadForSave = exports.labelForFileType = exports.endpointFromFileType = exports.appPathFor = exports.FILE_TYPE_VISUALIZATION = exports.FILE_TYPE_MAP = exports.FILE_TYPE_EVENT_VISUALIZATION = exports.FILE_TYPE_EVENT_REPORT = void 0;
var _d2I18n = _interopRequireDefault(require("@dhis2/d2-i18n"));
var _visTypes = require("../../modules/visTypes.js");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const FILE_TYPE_EVENT_REPORT = exports.FILE_TYPE_EVENT_REPORT = 'eventReport';
const FILE_TYPE_VISUALIZATION = exports.FILE_TYPE_VISUALIZATION = 'visualization';
const FILE_TYPE_MAP = exports.FILE_TYPE_MAP = 'map';
const FILE_TYPE_EVENT_VISUALIZATION = exports.FILE_TYPE_EVENT_VISUALIZATION = 'eventVisualization';
const supportedFileTypes = exports.supportedFileTypes = [FILE_TYPE_EVENT_REPORT, FILE_TYPE_VISUALIZATION, FILE_TYPE_MAP, FILE_TYPE_EVENT_VISUALIZATION];
const endpointFromFileType = fileType => `${fileType}s`;

// Lower-case labels for use mid-sentence in the dialogs, e.g.
// "Delete pivot table". Built on each call so the current locale is used.
exports.endpointFromFileType = endpointFromFileType;
const getEventVisualizationLabels = () => ({
  [_visTypes.VIS_TYPE_COLUMN]: _d2I18n.default.t('column chart'),
  [_visTypes.VIS_TYPE_STACKED_COLUMN]: _d2I18n.default.t('stacked column chart'),
  [_visTypes.VIS_TYPE_BAR]: _d2I18n.default.t('bar chart'),
  [_visTypes.VIS_TYPE_STACKED_BAR]: _d2I18n.default.t('stacked bar chart'),
  [_visTypes.VIS_TYPE_LINE]: _d2I18n.default.t('line chart'),
  [_visTypes.VIS_TYPE_LINE_LIST]: _d2I18n.default.t('line list'),
  [_visTypes.VIS_TYPE_AREA]: _d2I18n.default.t('area chart'),
  [_visTypes.VIS_TYPE_STACKED_AREA]: _d2I18n.default.t('stacked area chart'),
  [_visTypes.VIS_TYPE_PIE]: _d2I18n.default.t('pie chart'),
  [_visTypes.VIS_TYPE_RADAR]: _d2I18n.default.t('radar chart'),
  [_visTypes.VIS_TYPE_GAUGE]: _d2I18n.default.t('gauge'),
  [_visTypes.VIS_TYPE_YEAR_OVER_YEAR_LINE]: _d2I18n.default.t('year over year line chart'),
  [_visTypes.VIS_TYPE_YEAR_OVER_YEAR_COLUMN]: _d2I18n.default.t('year over year column chart'),
  [_visTypes.VIS_TYPE_SINGLE_VALUE]: _d2I18n.default.t('single value'),
  [_visTypes.VIS_TYPE_PIVOT_TABLE]: _d2I18n.default.t('pivot table'),
  [_visTypes.VIS_TYPE_SCATTER]: _d2I18n.default.t('scatter chart'),
  [_visTypes.VIS_TYPE_BUBBLE]: _d2I18n.default.t('bubble chart')
});

// eventVisualization covers every EventVisualizationType, so the vis type
// decides the label. A missing vis type keeps the old "line list" label and
// an unknown one falls back to "visualization".
const labelForEventVisualization = (visType = _visTypes.VIS_TYPE_LINE_LIST) => {
  var _getEventVisualizatio;
  return (_getEventVisualizatio = getEventVisualizationLabels()[visType]) !== null && _getEventVisualizatio !== void 0 ? _getEventVisualizatio : _d2I18n.default.t('visualization');
};
const labelForFileType = (fileType, visType) => {
  switch (fileType) {
    case FILE_TYPE_EVENT_REPORT:
      return _d2I18n.default.t('event report');
    case FILE_TYPE_EVENT_VISUALIZATION:
      return labelForEventVisualization(visType);
    case FILE_TYPE_MAP:
      return _d2I18n.default.t('map');
    case FILE_TYPE_VISUALIZATION:
      return _d2I18n.default.t('visualization');
    default:
      return fileType;
  }
};
exports.labelForFileType = labelForFileType;
const appPathFor = (fileType, id, apiVersion) => {
  switch (fileType) {
    case FILE_TYPE_VISUALIZATION:
      return `dhis-web-data-visualizer/#/${id}`;
    case FILE_TYPE_MAP:
      return `dhis-web-maps/#/${id}`;
    case FILE_TYPE_EVENT_VISUALIZATION:
      // VERSION-TOGGLE: remove when 42 is the lowest supported version
      return apiVersion >= 42 ? `dhis-web-line-listing/#/${id}` : `api/apps/line-listing/#/${id}`;
    default:
      return `${window.location.search}${window.location.hash}`;
  }
};
exports.appPathFor = appPathFor;
const preparePayloadForSaveAs = ({
  visualization,
  name,
  description
}) => {
  delete visualization.id;
  delete visualization.created;
  delete visualization.createdBy;
  delete visualization.user;
  visualization.name = name || visualization.name || _d2I18n.default.t('Untitled {{visualizationType}}, {{date}}', {
    visualizationType: (0, _visTypes.getDisplayNameByVisType)(visualization.type),
    date: new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    })
  });
  visualization.description = description !== undefined ? description : visualization.description;
  return visualization;
};
exports.preparePayloadForSaveAs = preparePayloadForSaveAs;
const preparePayloadForSave = ({
  visualization,
  name,
  description
}) => {
  visualization.name = name || visualization.name || _d2I18n.default.t('Untitled {{visualizationType}}, {{date}}', {
    visualizationType: (0, _visTypes.getDisplayNameByVisType)(visualization.type),
    date: new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    })
  });
  visualization.description = description !== undefined ? description : visualization.description;
  delete visualization.displayName;
  delete visualization.displayDescription;
  return visualization;
};
exports.preparePayloadForSave = preparePayloadForSave;