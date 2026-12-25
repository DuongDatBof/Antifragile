import { AfCard } from '../components/AfCard';

export interface MobileComponentMenuItem {
  id:
    | 'comp-button'
    | 'comp-icon-button'
    | 'comp-fab'
    | 'comp-text-field'
    | 'comp-switch'
    | 'comp-checkbox'
    | 'comp-radio'
    | 'comp-chip'
    | 'comp-slider'
    | 'comp-top-app-bar'
    | 'comp-bottom-nav'
    | 'comp-tabs'
    | 'comp-list-item'
    | 'comp-card'
    | 'comp-dialog-alert'
    | 'comp-bottom-sheet'
    | 'comp-snackbar-toast'
    | 'comp-progress';
  label: string;
  m3: string;
  hig: string;
}

export const MOBILE_COMPONENTS_MENU: MobileComponentMenuItem[] = [
  { id: 'comp-button', label: 'Button', m3: 'Button / FilledTonalButton / OutlinedButton / TextButton', hig: 'Button (.borderedProminent / .bordered / .plain)' },
  { id: 'comp-icon-button', label: 'Icon Button', m3: 'IconButton / IconToggleButton', hig: 'Button (icon-only · 48pt target)' },
  { id: 'comp-fab', label: 'Floating Action Button', m3: 'FloatingActionButton / ExtendedFAB', hig: 'Floating primary action' },
  { id: 'comp-text-field', label: 'Text Field', m3: 'OutlinedTextField / FilledTextField', hig: 'TextField / SecureField' },
  { id: 'comp-switch', label: 'Switch', m3: 'Switch', hig: 'Toggle' },
  { id: 'comp-checkbox', label: 'Checkbox', m3: 'Checkbox / TriStateCheckbox', hig: 'Multi-select control' },
  { id: 'comp-radio', label: 'Radio Button', m3: 'RadioButton', hig: 'Picker (single choice)' },
  { id: 'comp-chip', label: 'Chip', m3: 'FilterChip / AssistChip / InputChip', hig: 'Pill toggle / tag control' },
  { id: 'comp-slider', label: 'Slider', m3: 'Slider / RangeSlider', hig: 'Slider' },
  { id: 'comp-top-app-bar', label: 'Top App Bar', m3: 'TopAppBar / CenterAlignedTopAppBar', hig: 'NavigationStack + .navigationTitle / .toolbar' },
  { id: 'comp-bottom-nav', label: 'Bottom Navigation', m3: 'NavigationBar', hig: 'TabView (Tab Bar)' },
  { id: 'comp-tabs', label: 'Tabs & Segmented', m3: 'PrimaryTabRow / SegmentedButton', hig: 'Picker (.segmented)' },
  { id: 'comp-list-item', label: 'List Item', m3: 'ListItem', hig: 'List / Section (.insetGrouped)' },
  { id: 'comp-card', label: 'Card', m3: 'Card / ElevatedCard / OutlinedCard', hig: 'Grouped surface container' },
  { id: 'comp-dialog-alert', label: 'Dialog & Alert', m3: 'AlertDialog / AfDialog', hig: '.alert() / .confirmationDialog() / AfDialog' },
  { id: 'comp-bottom-sheet', label: 'Bottom Sheet', m3: 'ModalBottomSheet', hig: '.sheet() + .presentationDetents' },
  { id: 'comp-snackbar-toast', label: 'Snackbar & Toast', m3: 'Snackbar / SnackbarHost', hig: 'Overlay toast banner' },
  { id: 'comp-progress', label: 'Progress Indicator', m3: 'Circular / LinearProgressIndicator', hig: 'ProgressView' },
];

export function InProgressComponentPage({ item }: { item: MobileComponentMenuItem }) {
  return (
    <div>
      <p className="af-eyebrow">MOBILE COMPONENTS</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <h1 className="af-h1" style={{ margin: 0 }}>{item.label}</h1>
        <span className="af-badge pending">In Progress</span>
      </div>
      <p className="af-lead">
        This component specification is queued while token foundations are being standardized.
      </p>
      <AfCard>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          <div>
            <div className="af-micro-label" style={{ fontSize: '11px', marginBottom: '4px' }}>
              Android (Material 3)
            </div>
            <span className="af-code">{item.m3}</span>
          </div>
          <div>
            <div className="af-micro-label" style={{ fontSize: '11px', marginBottom: '4px' }}>
              iOS (Apple HIG)
            </div>
            <span className="af-code">{item.hig}</span>
          </div>
        </div>
      </AfCard>
    </div>
  );
}
