/**
 * 天穆村地方史展览 - 数据配置区
 * 非技术人员可在此直接修改、添加史料内容
 */

export interface MapPoint {
  id: string;
  title: string;
  coords: [number, number]; // [lat, lng]
  images: string[];
  description: string;
  audioUrl?: string;
}

export interface MapConfig {
  imageUrl: string;
  bounds: [[number, number], [number, number]]; // [[south, west], [north, east]]
  points: MapPoint[];
}

export const EXHIBITION_CONFIG = {
  siteTitle: "天穆村地方史展览",
  siteSubtitle: "Heritage of Tianmu Village",
  homeBg: "https://images.unsplash.com/photo-1518709368323-96b6e4e5bc0b?q=80&w=2670&auto=format&fit=crop",
  exhibitionUrl: "https://lily-725.github.io/museum/index.html",
  
  maps: {
    "1950": {
      imageUrl: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2000&auto=format&fit=crop", // Placeholder for 1950 map
      bounds: [[39.1, 117.1], [39.3, 117.3]],
      points: [
        {
          id: "1950-1",
          title: "天穆村口老槐树",
          coords: [39.2, 117.2],
          images: ["https://picsum.photos/seed/tree1/800/600"],
          description: "1950年代的天穆村口，有一棵合抱之木的老槐树，是村民纳凉议事的核心点位。这里见证了村庄半个世纪的变迁。",
          audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        },
        {
          id: "1950-2",
          title: "旧村公所",
          coords: [39.22, 117.18],
          images: ["https://picsum.photos/seed/office/800/600"],
          description: "当时的村行政中心，青砖瓦房，典型的北方村落建筑风格。内部保留了当年的文书存档柜。",
          audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
        },
        // 添加更多 1950 年点位...
      ]
    },
    "2000": {
      imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2000&auto=format&fit=crop", // Placeholder for 2000 map
      bounds: [[39.1, 117.1], [39.3, 117.3]],
      points: [
        {
          id: "2000-1",
          title: "天穆广场",
          coords: [39.18, 117.22],
          images: ["https://picsum.photos/seed/square/800/600"],
          description: "进入21世纪，天穆广场建成，成为现代社区生活的核心。周边的旧建筑已部分拆迁，展露出城市化的雏形。",
          audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
        },
        {
          id: "2000-2",
          title: "回民小学新校舍",
          coords: [39.21, 117.24],
          images: ["https://picsum.photos/seed/school/800/600"],
          description: "由社会各界捐资兴建的教学楼，标志着天穆村教育事业步入现代化。这里培养了一代又一代新天穆人。",
          audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
        }
      ]
    }
  }
};
