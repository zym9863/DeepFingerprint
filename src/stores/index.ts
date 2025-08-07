import { writable, derived } from 'svelte/store';
import type { MemoryFingerprint, EchoLetter, UserData } from '../types';
import { nanoid } from 'nanoid';

// 初始化用户数据
const initialUserData: UserData = {
  fingerprints: [],
  letters: [],
  resonatedFingerprints: []
};

// 从localStorage加载数据
function loadUserData(): UserData {
  const stored = localStorage.getItem('deepFingerprint');
  if (stored) {
    try {
      const data = JSON.parse(stored);
      // 转换日期字符串为Date对象
      data.fingerprints = data.fingerprints.map((f: any) => ({
        ...f,
        createdAt: new Date(f.createdAt)
      }));
      data.letters = data.letters.map((l: any) => ({
        ...l,
        createdAt: new Date(l.createdAt)
      }));
      return data;
    } catch (e) {
      console.error('Failed to load user data:', e);
    }
  }
  return initialUserData;
}

// 保存数据到localStorage
function saveUserData(data: UserData) {
  localStorage.setItem('deepFingerprint', JSON.stringify(data));
}

// 创建主存储
export const userData = writable<UserData>(loadUserData());

// 订阅存储变化并自动保存
userData.subscribe(data => {
  saveUserData(data);
});

// 公共指纹（模拟从服务器获取）
export const publicFingerprints = writable<MemoryFingerprint[]>([
  {
    id: 'sample-1',
    content: '那年夏天的晚风，吹过我们并肩坐过的天台。现在每次路过那里，还是会不自觉地停下脚步。',
    emotion: 'nostalgia',
    createdAt: new Date('2024-06-15'),
    isPublic: true,
    likes: 42,
    resonances: 18
  },
  {
    id: 'sample-2',
    content: '我曾以为成熟就是不再需要任何人，可是现在才明白，真正的成熟是知道自己需要谁，却还能好好生活。',
    emotion: 'bittersweet',
    createdAt: new Date('2024-07-20'),
    isPublic: true,
    likes: 89,
    resonances: 34
  },
  {
    id: 'sample-3',
    content: '删了又写，写了又删的那条消息，最终还是没有发出去。有些话，错过了就真的错过了。',
    emotion: 'regret',
    createdAt: new Date('2024-08-01'),
    isPublic: true,
    likes: 156,
    resonances: 67
  }
]);

// 派生存储：用户的公开指纹
export const userPublicFingerprints = derived(
  userData,
  $userData => $userData.fingerprints.filter(f => f.isPublic)
);

// 派生存储：用户的私密指纹
export const userPrivateFingerprints = derived(
  userData,
  $userData => $userData.fingerprints.filter(f => !f.isPublic)
);

// 操作函数
export function addFingerprint(content: string, emotion: MemoryFingerprint['emotion'], isPublic: boolean) {
  userData.update(data => {
    const newFingerprint: MemoryFingerprint = {
      id: nanoid(),
      content,
      emotion,
      createdAt: new Date(),
      isPublic,
      likes: 0,
      resonances: 0
    };
    
    return {
      ...data,
      fingerprints: [...data.fingerprints, newFingerprint]
    };
  });
}

export function addLetter(recipient: EchoLetter['recipient'], content: string, emotion: string) {
  userData.update(data => {
    const newLetter: EchoLetter = {
      id: nanoid(),
      recipient,
      content,
      emotion,
      createdAt: new Date()
    };
    
    return {
      ...data,
      letters: [...data.letters, newLetter]
    };
  });
  
  // 返回匹配的指纹（简单的情感匹配）
  return findMatchingFingerprints(emotion);
}

export function resonateWithFingerprint(fingerprintId: string) {
  userData.update(data => {
    if (!data.resonatedFingerprints.includes(fingerprintId)) {
      return {
        ...data,
        resonatedFingerprints: [...data.resonatedFingerprints, fingerprintId]
      };
    }
    return data;
  });
  
  // 如果是公共指纹，增加共鸣数
  publicFingerprints.update(fingerprints => {
    return fingerprints.map(f => {
      if (f.id === fingerprintId) {
        return { ...f, resonances: f.resonances + 1 };
      }
      return f;
    });
  });
}

// 查找匹配的指纹（基于情感相似度）
function findMatchingFingerprints(emotion: string): MemoryFingerprint[] {
  let allPublicFingerprints: MemoryFingerprint[] = [];
  
  publicFingerprints.subscribe(fps => {
    allPublicFingerprints = fps;
  })();
  
  // 简单的匹配逻辑：返回相似情感的指纹
  const emotionMap: { [key: string]: string[] } = {
    'nostalgia': ['nostalgia', 'bittersweet', 'melancholy'],
    'regret': ['regret', 'longing', 'melancholy'],
    'longing': ['longing', 'nostalgia', 'regret'],
    'bittersweet': ['bittersweet', 'nostalgia', 'melancholy'],
    'melancholy': ['melancholy', 'nostalgia', 'bittersweet']
  };
  
  const relatedEmotions = emotionMap[emotion] || [emotion];
  return allPublicFingerprints
    .filter(f => relatedEmotions.includes(f.emotion))
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
}
