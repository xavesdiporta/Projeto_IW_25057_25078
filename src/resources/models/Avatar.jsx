import { useState } from 'react';
import './Avatar.css';

// Mostra a foto do utilizador, ou as iniciais se não houver foto (ou o link falhar)
export default function Avatar({ foto, nome, size = 40 }) {
    const [falhou, setFalhou] = useState(false);

    const iniciais = (nome || '?')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((parte) => parte[0].toUpperCase())
        .join('');

    const estilo = { width: size, height: size, fontSize: size * 0.4 };

    if (foto && !falhou) {
        return (
            <img
                src={foto}
                alt={nome}
                className="avatar avatar-img"
                style={estilo}
                onError={() => setFalhou(true)}
            />
        );
    }

    return (
        <div className="avatar avatar-iniciais" style={estilo}>
            {iniciais}
        </div>
    );
}
