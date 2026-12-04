import * as Select from '@radix-ui/react-select'
import Icon from './Icon.jsx'
import './ui.css'

// Dropdown pilihan berbasis Radix UI
// options: [{ value, label }]   (value tidak boleh string kosong)
export default function UiSelect({ value, onChange, options, placeholder = 'Pilih…', ariaLabel }) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger className="select-trigger" aria-label={ariaLabel}>
        <Select.Value placeholder={placeholder} />
        <Select.Icon><Icon name="expand" size={20} /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="select-content" position="popper" sideOffset={6}>
          <Select.Viewport className="select-viewport">
            {options.map((o) => (
              <Select.Item key={o.value} value={o.value} className="select-item">
                <Select.ItemText>{o.label}</Select.ItemText>
                <Select.ItemIndicator><Icon name="check" size={18} /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}