import { Icon } from './Icon';

export function StatCircle({ icon, image, value, label }: { icon?: string; image?: string; value: string; label: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: 'var(--gl-forest-900)' }}>
      <span style={{ width: 88, height: 88, borderRadius: '50%', border: '2px solid var(--gl-forest-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        {image ? <img src={image} alt="" style={{ width: 62, height: 62 }} /> : <Icon name={icon || 'leaf'} size={30} color="var(--gl-mint-500)" />}
      </span>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>{value}</div>
        <div style={{ fontSize: 14, lineHeight: 1.5, marginTop: 6, textWrap: 'pretty' }}>{label}</div>
      </div>
    </div>
  );
}
