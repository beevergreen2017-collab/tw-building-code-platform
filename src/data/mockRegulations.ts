export interface Regulation {
    id: string;
    title: string;
    category: string;
    article: string;
    content: string;
    lastUpdated: string;
}

export const MOCK_REGULATIONS: Regulation[] = [
    {
        id: '1',
        title: '建築法',
        category: '基本法規',
        article: '第 1 條',
        content: '為實施建築管理，以維護公共安全、公共交通、公共衛生及增進市容觀瞻，特制定本法；本法未規定者，適用其他法律之規定。',
        lastUpdated: '2024-01-01',
    },
    {
        id: '2',
        title: '建築法',
        category: '基本法規',
        article: '第 2 條',
        content: '主管建築機關，在中央為內政部；在直轄市為直轄市政府；在縣（市）為縣（市）政府。\n在第三條規定之地區，如以特設之管理機關為主管建築機關者，應經內政部之核定。',
        lastUpdated: '2024-01-01',
    },
    {
        id: '3',
        title: '建築技術規則建築設計施工編',
        category: '技術規則',
        article: '第 1 條',
        content: '本編建築技術用語定義如下：\n一、一宗土地：本法第十一條所稱一宗土地，指一幢或二幢以上有連帶使用性之建築物所使用之建築基地。但建築基地為道路、鐵路或永久性空地等分隔者，不視為一宗土地。\n二、建築基地面積：建築基地之水平投影面積。',
        lastUpdated: '2023-12-15',
    },
    {
        id: '4',
        title: '消防法',
        category: '消防法規',
        article: '第 6 條',
        content: '本法所定各類場所之管理權人對其實際支配管理之場所，應設置並維護其消防安全設備；場所之分類及消防安全設備設置之標準，由中央主管機關定之。\n消防機關得依前項所定各類場所之危險程度，分類列管檢查及複查。',
        lastUpdated: '2023-06-21',
    },
    {
        id: '5',
        title: '都市計畫法',
        category: '都市計畫',
        article: '第 32 條',
        content: '都市計畫得劃定住宅、商業、工業等使用區，並得視實際需要，劃定其他使用區或特定專用區。\n前項各使用區，得視實際需要，再予以劃分，分別予以不同程度之使用管制。',
        lastUpdated: '2021-05-26',
    },
];
