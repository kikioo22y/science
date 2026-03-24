export type Subject = "物理" | "化学" | "生物" | "地理";

export interface Experiment {
  id: string;
  title: string;
  grade: number;
  description: string;
  thumbnail: string;
  category: string;
  subject: Subject; // 添加科目属性
}

export const experiments: Experiment[] = [
  // 三年级
  {
    id: "water-properties",
    title: "水是什么样的",
    grade: 3,
    description: "通过观察和实验，了解水的颜色、气味、形状等基本特征。",
    thumbnail: "https://images.unsplash.com/photo-1548919973-5cdf59267f11?w=400&h=250&fit=crop",
    category: "物质世界",
    subject: "化学",
  },
  {
    id: "snail-secrets",
    title: "蜗牛的秘密",
    grade: 3,
    description: "近距离观察蜗牛的身体结构、运动方式和生活习性。",
    thumbnail: "https://images.unsplash.com/photo-1533177191326-38466ad9370c?w=400&h=250&fit=crop",
    category: "生命科学",
    subject: "生物",
  },
  {
    id: "plant-growth",
    title: "植物的生长",
    grade: 3,
    description: "记录植物从种子发芽到成长的全过程，观察其生命周期。",
    thumbnail: "https://images.unsplash.com/photo-1463123081488-729f651b9d1e?w=400&h=250&fit=crop",
    category: "生命科学",
    subject: "生物",
  },
  // 四年级
  {
    id: "light-bulb",
    title: "小灯泡亮了",
    grade: 4,
    description: "学习电路的基本连接方式，探索如何让小灯泡发光。",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop",
    category: "能量",
    subject: "物理",
  },
  {
    id: "weather-observation",
    title: "天气的观察",
    grade: 4,
    description: "学习使用气象仪器，记录和分析云量、降水量和气温。",
    thumbnail: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=400&h=250&fit=crop",
    category: "地球与宇宙",
    subject: "地理",
  },
  {
    id: "soil-components",
    title: "土壤的成分",
    grade: 4,
    description: "通过实验分析土壤中的水分、空气、腐殖质和沙土成分。",
    thumbnail: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=250&fit=crop",
    category: "物质世界",
    subject: "化学",
  },
  // 五年级
  {
    id: "light-propagation",
    title: "光是怎么传播的",
    grade: 5,
    description: "通过模拟实验，验证光在同种均匀介质中沿直线传播。",
    thumbnail: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=400&h=250&fit=crop",
    category: "能量",
    subject: "物理",
  },
  {
    id: "sink-or-float",
    title: "沉与浮",
    grade: 5,
    description: "探索物体在水中的沉浮规律，了解浮力的基本原理。",
    thumbnail: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=250&fit=crop",
    category: "物质世界",
    subject: "物理",
  },
  {
    id: "geometry-nature",
    title: "自然界中的几何",
    grade: 5,
    description: "探索蜂窝、晶体等自然界中的几何图形，了解其数学美感。",
    thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd48219d1?w=400&h=250&fit=crop",
    category: "技术与工程",
    subject: "物理",
  },
  // 六年级
  {
    id: "moon-phases",
    title: "月相的变化",
    grade: 6,
    description: "模拟月球绕地球公转的过程，观察月相在一个月内的变化规律。",
    thumbnail: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=400&h=250&fit=crop",
    category: "地球与宇宙",
    subject: "地理",
  },
  {
    id: "micro-world",
    title: "显微镜下的世界",
    grade: 6,
    description: "进入微观世界，观察洋葱表皮细胞和水中的微生物。",
    thumbnail: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&h=250&fit=crop",
    category: "生命科学",
    subject: "生物",
  },
  {
    id: "energy-conversion",
    title: "能量转换实验",
    grade: 6,
    description: "通过实验观察电能、动能、热能之间的相互转换。",
    thumbnail: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=250&fit=crop",
    category: "能量",
    subject: "物理",
  },
];
