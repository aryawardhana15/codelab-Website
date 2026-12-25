import PanelMasuk from '@/components/labu/PanelMasuk';
import { loginBranding } from '../data/loginData';

export default function LoginBranding() {
    return (
        <PanelMasuk
            judul={loginBranding.title}
            judulKuning={loginBranding.titleHighlight}
            isi={loginBranding.subtitle}
            robot="robot-lambai"
            hiasan="otak"
        />
    );
}
