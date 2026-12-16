function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { SaveAsDialog } from '../SaveAsDialog.js';
describe('FileMenu - SaveAsDialog component', () => {
  const onClose = jest.fn();
  const onSaveAs = jest.fn();
  const props = {
    type: 'visualization',
    object: {
      name: 'Save as name test',
      description: 'Save as description test'
    },
    onClose,
    onSaveAs
  };
  test('renders a Modal component', () => {
    render(/*#__PURE__*/React.createElement(SaveAsDialog, props));
    expect(screen.getByTestId('file-menu-saveas-modal')).toBeInTheDocument();
  });
  test('renders a ModalTitle containing the type prop', () => {
    render(/*#__PURE__*/React.createElement(SaveAsDialog, props));
    expect(screen.getByRole('heading')).toHaveTextContent(`Save ${props.type} as`);
  });
  test('uses the vis type for the heading of an event visualization', () => {
    render(/*#__PURE__*/React.createElement(SaveAsDialog, _extends({}, props, {
      type: "eventVisualization",
      object: {
        ...props.object,
        type: 'PIVOT_TABLE'
      }
    })));
    expect(screen.getByRole('heading')).toHaveTextContent('Save pivot table as');
  });
  test('renders a InputField for name with prefilled value from the object prop', () => {
    render(/*#__PURE__*/React.createElement(SaveAsDialog, props));
    expect(screen.getByTestId('file-menu-saveas-modal-name')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeVisible();
    expect(screen.getByDisplayValue('Save as name test (copy)')).toBeInTheDocument();
  });
  test('renders a TextAreaField for description with prefilled value from the object prop', () => {
    render(/*#__PURE__*/React.createElement(SaveAsDialog, props));
    expect(screen.getByTestId('file-menu-saveas-modal-description')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeVisible();
    expect(screen.getByDisplayValue(props.object.description)).toBeInTheDocument();
  });
  test('calls the onSaveAs callback when the Save button is clicked', async () => {
    const user = userEvent.setup();
    render(/*#__PURE__*/React.createElement(SaveAsDialog, props));
    const saveButton = screen.getByRole('button', {
      name: 'Save'
    });
    await user.click(saveButton);
    expect(onSaveAs).toHaveBeenCalledWith({
      name: 'Save as name test (copy)',
      description: props.object.description
    });
  });
  test('calls the onClose callback when the Cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(/*#__PURE__*/React.createElement(SaveAsDialog, props));
    const cancelButton = screen.getByRole('button', {
      name: 'Cancel'
    });
    await user.click(cancelButton);
    expect(onClose).toHaveBeenCalled();
  });
});