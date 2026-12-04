import {
    LayoutGrid,
    Smartphone,
    Sofa,
    Bike,
    Shirt,
    BookOpen,
    BedDouble,
    Car,
    Gamepad2,
    Package,
} from 'lucide-react';
import './CategoryFilter.css';

const CATEGORIAS = [
    { nome: 'Todas', icon: LayoutGrid },
    { nome: 'Eletrónica', icon: Smartphone },
    { nome: 'Mobiliário', icon: Sofa },
    { nome: 'Desporto', icon: Bike },
    { nome: 'Roupa', icon: Shirt },
    { nome: 'Livros e Estudo', icon: BookOpen },
    { nome: 'Alojamento', icon: BedDouble },
    { nome: 'Veículos', icon: Car },
    { nome: 'Gaming', icon: Gamepad2 },
    { nome: 'Outros', icon: Package },
];

export default function CategoryFilter({ categoriaSelecionada, onSelecionarCategoria }) {
    return (
        <section className="categories-section">
            <div className="categories-list">
                {CATEGORIAS.map((cat) => {
                    const IconComponent = cat.icon;
                    const ativa = categoriaSelecionada === cat.nome;
                    return (
                        <button
                            key={cat.nome}
                            type="button"
                            className={`category-pill ${ativa ? 'active' : ''}`}
                            onClick={() => onSelecionarCategoria(cat.nome)}
                        >
                            <div className="category-icon-circle">
                                <IconComponent size={20} />
                            </div>
                            <span>{cat.nome}</span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}