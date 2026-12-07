import { DescribedSelect } from '@/components/ui/described-select';
import { PROFILE_OPTIONS } from '@/services/describedOptions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { MaterialCategory } from '@/services/materialService';
import type { MaterialUsageProperties } from '@/services/materialUsageService';

const fields = {
  frame_profile: { title: 'Frame profile properties', label: 'Profile type', key: 'profileType',
    options: { outer_frame: 'Outer Frame', mullion: 'Mullion', transom: 'Transom', corner_post: 'Corner Post' } },
  glass: { title: 'Glass properties', label: 'Glass type', key: 'glassType',
    options: { clear: 'Clear', frosted: 'Frosted', 'custom-tint': 'Custom Tint' } },
  hardware: { title: 'Hardware properties', label: 'Hardware type', key: 'hardwareType',
    options: { handle: 'Handle', lock: 'Lock', hinge: 'Hinge', roller: 'Roller', folding_hardware: 'Folding hardware', pivot_hardware: 'Pivot hardware' } },
};
export function MaterialCategoryFields({ category, properties, onChange }: {
  category: MaterialCategory; properties: MaterialUsageProperties; onChange: (values: MaterialUsageProperties) => void;
}) {
  if (category === 'accessory') return null;
  const field = fields[category];
  const value = String(properties[field.key] || 'none');
  const options: Record<string, string> = field.options;
  const selectedProfile = category === 'frame_profile' ? PROFILE_OPTIONS.find(option => option.value === value) ?? PROFILE_OPTIONS[0] : undefined;
  return <section className="space-y-4 rounded-lg border p-4">
    <h3 className="font-medium">{field.title}</h3>
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2"><Label htmlFor={field.key}>{field.label}</Label>
        {category === 'frame_profile' ? <DescribedSelect id={field.key} label={field.label} value={value} options={PROFILE_OPTIONS}
          onChange={v => onChange({ ...properties, [field.key]: v === 'none' ? undefined : v })} /> : <Select value={value} onValueChange={v => { if (v) onChange({ ...properties, [field.key]: v === 'none' ? undefined : v }); }}>
          <SelectTrigger id={field.key} className="w-full"><SelectValue>{options[value] || 'Select'}</SelectValue></SelectTrigger>
          <SelectContent><SelectItem value="none">— None —</SelectItem>{Object.entries(options).map(([key, label]) => <SelectItem key={key} value={key}>{label}</SelectItem>)}</SelectContent>
        </Select>}
      </div>
      {category === 'glass' && <div className="space-y-2"><Label htmlFor="thickness">Thickness (mm)</Label>
        <Input id="thickness" type="number" step="0.1" min="0" value={typeof properties.thickness === 'number' ? properties.thickness : ''}
          onChange={e => onChange({ ...properties, thickness: e.target.value === '' ? undefined : Number(e.target.value) })} placeholder="e.g. 4" /></div>}
    </div>
    {selectedProfile && <div className="rounded-md border bg-muted/30 p-3 text-sm" aria-live="polite">
      <p className="font-medium">{selectedProfile.label}</p>
      <p className="mt-1 text-muted-foreground">{selectedProfile.description}</p>
      <p className="mt-2"><span className="font-medium">Calculation: </span>{selectedProfile.calculation}</p>
      {value !== 'none' && <p className="mt-2 text-xs text-muted-foreground">The examples assume Unit is Per Meter. Your usage quantity is multiplied by this measurement and by the number of doors or windows quoted.</p>}
    </div>}
  </section>;
}
