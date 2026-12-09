
import { AncestryResponseDTO } from '../DTO/ancestry.dto';
import { MOCK_REFERENCES } from './references.mock';

export const MOCK_ANCESTRIES: AncestryResponseDTO[] = [
    {
        anc_id: '1',
        anc_name: 'Demonio',
        anc_description: 'Entidades caóticas originárias de planos inferiores, marcadas por traços infernais, resistência elemental e uma natureza implacável.',
        anc_image: 'https://static.wikia.nocookie.net/tsrd/images/d/d2/Dem%C3%B4nios_%28Ascendentes%29.jpg/revision/latest?cb=20190314173823&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-01-10T08:30:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '1', aut_name: 'Livia' },
        anc_updated_by: null
    },
    {
        anc_id: '2',
        anc_name: 'Dheuri',
        anc_description: 'Ancestralidade mística e incomum, conhecida por sua forte ligação com energias arcanas ancestrais e tradições reclusas.',
        anc_image: 'https://www.enworld.org/media/dwarf-jpg.78604/full',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-01-15T14:20:00',
        anc_updated_at: '2026-02-03T10:15:00',
        anc_created_by: { aut_id: '2', aut_name: 'Nathan' },
        anc_updated_by: { aut_id: '1', aut_name: 'Livia' }
    },
    {
        anc_id: '3',
        anc_name: 'Dracono',
        anc_description: 'Humanoides dracônicos orgulhosos, dotados de escamas esculturais, forte senso de clã e capacidade de expelir sopro elemental.',
        anc_image: 'https://static.wikia.nocookie.net/dd-5e-velven/images/8/80/Dragonborn.jpg/revision/latest?cb=20180219182623&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-02-01T09:00:00',
        anc_updated_at: '2026-02-15T16:45:00',
        anc_created_by: { aut_id: '1', aut_name: 'Livia' },
        anc_updated_by: { aut_id: '3', aut_name: 'Administrador' }
    },
    {
        anc_id: '4',
        anc_name: 'Drow',
        anc_description: 'Elfos subterrâneos de pele escura, célebres por sua astúcia, agilidade nas sombras e maestria sobre a magia e o veneno.',
        anc_image: 'https://static.wikia.nocookie.net/iccarion/images/6/68/Drowz.jpg/revision/latest?cb=20210219062214&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-02-20T11:30:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '4', aut_name: 'Mestre Arkan' },
        anc_updated_by: null
    },
    {
        anc_id: '5',
        anc_name: 'Elfo',
        anc_description: 'Seres longevos de graça inconfundível, profunda conexão com a natureza, artes arcanas e sentidos aguçados.',
        anc_image: 'https://static.wixstatic.com/media/371a13_da64c793f0a743ce846c0ea8f2dd9332~mv2.jpg/v1/fill/w_280,h_327,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/371a13_da64c793f0a743ce846c0ea8f2dd9332~mv2.jpg',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-03-05T13:00:00',
        anc_updated_at: '2026-04-01T09:20:00',
        anc_created_by: { aut_id: '3', aut_name: 'Administrador' },
        anc_updated_by: { aut_id: '2', aut_name: 'Nathan' }
    },
    {
        anc_id: '6',
        anc_name: 'Gigante',
        anc_description: 'Colossos de força descomunal, herdeiros de linhagens titânicas ligadas aos elementos fundamentais do mundo.',
        anc_image: 'https://i.pinimg.com/736x/79/85/23/7985238b7b8c22c6fb2d39eda2d150e5.jpg',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-03-12T07:45:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '2', aut_name: 'Nathan' },
        anc_updated_by: null
    },
    {
        anc_id: '7',
        anc_name: 'Gnalf',
        anc_description: 'Raça híbrida ou rústica de estatura robusta, conhecida por sua adaptabilidade a terrenos hostis e espírito sobrevivente.',
        anc_image: 'https://periloustales.wordpress.com/wp-content/uploads/2021/09/gnomes.jpg',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-04-08T15:10:00',
        anc_updated_at: '2026-04-20T12:00:00',
        anc_created_by: { aut_id: '4', aut_name: 'Mestre Arkan' },
        anc_updated_by: { aut_id: '1', aut_name: 'Livia' }
    },
    {
        anc_id: '8',
        anc_name: 'Gnomo',
        anc_description: 'Pequenos inventores e estudiosos entusiastas, famosos por sua curiosidade insaciável, engenhosidade e ilusões mágicas.',
        anc_image: 'https://preview.redd.it/art-gnome-wizard-character-art-v0-5kwt80eyc5b41.jpg?width=1080&crop=smart&auto=webp&s=a9904976f498edf08124f6aa33d7efc87fb8751c',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-04-18T10:25:00',
        anc_updated_at: '2026-05-02T17:30:00',
        anc_created_by: { aut_id: '1', aut_name: 'Livia' },
        anc_updated_by: { aut_id: '4', aut_name: 'Mestre Arkan' }
    },
    {
        anc_id: '9',
        anc_name: 'Goblin',
        anc_description: 'Humanoides ágeis e espertos, mestres na furtividade, sobrevivência em ambientes apertados e soluções improvisadas.',
        anc_image: 'https://static.wikia.nocookie.net/coroa-das-entidades/images/e/ef/Goblin.jpg/revision/latest?cb=20190627210806&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-05-01T08:00:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '3', aut_name: 'Administrador' },
        anc_updated_by: null
    },
    {
        anc_id: '10',
        anc_name: 'Haufin',
        anc_description: 'Pequenos e calorosos folk, dotados de uma sorte inabalável, passos silenciosos e um forte amor pelo conforto do lar.',
        anc_image: 'https://static.wikia.nocookie.net/dd-5e-velven/images/0/08/Halfling.jpg/revision/latest?cb=20180219175418&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-05-16T16:40:00',
        anc_updated_at: '2026-06-10T11:15:00',
        anc_created_by: { aut_id: '2', aut_name: 'Nathan' },
        anc_updated_by: { aut_id: '3', aut_name: 'Administrador' }
    },
    {
        anc_id: '11',
        anc_name: 'Humano',
        anc_description: 'A mais versátil e ambiciosa das ancestralidades, marcada pela adaptabilidade, determinação e rápida expansão cultural.',
        anc_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj1dAIqAk6g2EkeIvfOwKaArqiITCQyRlH3fLEEGQt4wMzbyTVxLJyVuE&s=10',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-06-03T09:35:00',
        anc_updated_at: '2026-06-22T14:50:00',
        anc_created_by: { aut_id: '1', aut_name: 'Livia' },
        anc_updated_by: { aut_id: '2', aut_name: 'Nathan' }
    },
    {
        anc_id: '12',
        anc_name: 'Maitran',
        anc_description: 'Povo culto e diplomático, focado no equilíbrio entre sabedoria ancestral e inovação social nas grandes cidades.',
        anc_image: 'https://i.redd.it/xwlzn84zaj831.png',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-06-18T12:20:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '4', aut_name: 'Mestre Arkan' },
        anc_updated_by: null
    },
    {
        anc_id: '13',
        anc_name: 'Meio-Elfo',
        anc_description: 'Descendentes de humanos e elfos, transitam com facilidade entre dois mundos, combinando carisma, versatilidade e intuição.',
        anc_image: 'https://static.wikia.nocookie.net/pathfinderkingmaker_gamepedia_en/images/a/a9/Octavia.png/revision/latest?cb=20180927134243',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-07-02T10:00:00',
        anc_updated_at: '2026-07-15T13:40:00',
        anc_created_by: { aut_id: '3', aut_name: 'Administrador' },
        anc_updated_by: { aut_id: '1', aut_name: 'Livia' }
    },
    {
        anc_id: '14',
        anc_name: 'Meio-Orc',
        anc_description: 'Guerreiros viscerais que carregam a força bruta dos orcs e a resiliência estratégica dos humanos, buscando provar seu valor.',
        anc_image: 'https://i.pinimg.com/736x/cd/11/ec/cd11ec50e2747f9ac8b98f4247f3cfeb.jpg',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-07-10T14:15:00',
        anc_updated_at: '2026-08-01T09:30:00',
        anc_created_by: { aut_id: '2', aut_name: 'Nathan' },
        anc_updated_by: { aut_id: '4', aut_name: 'Mestre Arkan' }
    },
    {
        anc_id: '15',
        anc_name: 'Minotauro',
        anc_description: 'Humanoides bovinos imponentes, guiados por um código rígido de honra, força física formidável e instinto espacial incomparável.',
        anc_image: 'https://i.pinimg.com/originals/d6/d2/a0/d6d2a01f10e0877ca04e43bbdf1fe82f.jpg',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-07-25T08:50:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '1', aut_name: 'Livia' },
        anc_updated_by: null
    },
    {
        anc_id: '16',
        anc_name: 'Ogro',
        anc_description: 'Brutamontes massivos de força formidável, reconhecidos por sua presença intimidadora e resistência física formidável.',
        anc_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB5c3Wh9dpJpTU3sjXEfeMFw_yEeMC1CMvAov3xFB_fg&s=10',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-08-05T11:10:00',
        anc_updated_at: '2026-08-18T16:20:00',
        anc_created_by: { aut_id: '4', aut_name: 'Mestre Arkan' },
        anc_updated_by: { aut_id: '3', aut_name: 'Administrador' }
    },
    {
        anc_id: '17',
        anc_name: 'Orc',
        anc_description: 'Guerreiros ferozes com forte cultura tribal, valorizando a bravura em combate, a lealdade ao clã e a glória marcial.',
        anc_image: 'https://static.wikia.nocookie.net/coroa-das-entidades/images/d/d8/Orc.jpg/revision/latest?cb=20190627215321&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-08-12T13:30:00',
        anc_updated_at: '2026-09-03T10:45:00',
        anc_created_by: { aut_id: '3', aut_name: 'Administrador' },
        anc_updated_by: { aut_id: '2', aut_name: 'Nathan' }
    },
    {
        anc_id: '18',
        anc_name: 'Pessoa-Sapo',
        anc_description: 'Anfíbios humanoides adaptados a pântanos e rios, dotados de saltos prodigiosos, camuflagem natural e sintonia com as águas.',
        anc_image: 'https://i.pinimg.com/236x/97/16/65/971665650bb0a45040dec860ae6368d4.jpg',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-09-01T07:20:00',
        anc_updated_at: null,
        anc_created_by: { aut_id: '2', aut_name: 'Nathan' },
        anc_updated_by: null
    },
    {
        anc_id: '19',
        anc_name: 'Tíflin',
        anc_description: 'Marcados por uma herança infernal distante, exibem chifres e cauda, possuindo forte afinidade com a magia sombria e resistência a fogo.',
        anc_image: 'https://static.wikia.nocookie.net/tsrd/images/5/5b/5424ffc34b324e7496cba362872a5773.jpg/revision/latest?cb=20180624233655&path-prefix=pt-br',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-09-15T15:00:00',
        anc_updated_at: '2026-10-02T08:30:00',
        anc_created_by: { aut_id: '1', aut_name: 'Livia' },
        anc_updated_by: { aut_id: '4', aut_name: 'Mestre Arkan' }
    },
    {
        anc_id: '20',
        anc_name: 'Vinko',
        anc_description: 'Ancestralidade misteriosa e exótica, ligada a tradições culturais únicas e uma forte resiliência frente aos desafios do mundo.',
        anc_image: 'https://instagram.fgru6-1.fna.fbcdn.net/v/t51.82787-15/649234745_18107061103833174_1120069408198303204_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MjY0OTQ1MjE4MDI5ODY2MDMzMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=qNBRVJLa5vUQ7kNvwG1kLWJ&_nc_oc=AdpSiecYa36fwGnRxFK0kgD5g1HVJ3b4JfEyK3ItkBIxt-XxdLbpRmWrYf_TfsvxDETqefTqZz-xKlWECL5V3ZFG&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fgru6-1.fna&_nc_gid=fvp0AH6RBCcYFLrJZueAWg&_nc_ss=7a22e&oh=00_AQJ3hWMd7gP1HzonECl44xCxQIKzQv2VNZJ-NBCQTujQpw&oe=6A98F945',
        anc_references: MOCK_REFERENCES,
        anc_created_at: '2026-10-01T09:45:00',
        anc_updated_at: '2026-11-05T14:10:00',
        anc_created_by: { aut_id: '4', aut_name: 'Mestre Arkan' },
        anc_updated_by: { aut_id: '1', aut_name: 'Livia' }
    }
];
