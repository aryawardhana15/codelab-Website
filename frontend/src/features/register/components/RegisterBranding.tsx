import PanelMasuk from '@/components/labu/PanelMasuk';
import { registerBranding } from '../data/registerData';

export default function RegisterBranding() {
    return (
        <PanelMasuk
            judul={registerBranding.title}
            judulKuning={registerBranding.titleHighlight}
            isi={registerBranding.subtitle}
            robot="robot-senang"
            hiasan="piala"
        />
    );
}
