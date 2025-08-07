// 记忆指纹类型
export interface MemoryFingerprint {
  id: string;
  content: string;
  emotion: 'nostalgia' | 'regret' | 'longing' | 'bittersweet' | 'melancholy';
  createdAt: Date;
  isPublic: boolean;
  likes: number;
  resonances: number; // 共鸣数
}

// 余温信件类型
export interface EchoLetter {
  id: string;
  recipient: 'past-self' | 'someone' | 'unknown';
  content: string;
  emotion: string;
  createdAt: Date;
  matchedFingerprints?: string[]; // 匹配到的指纹ID
}

// 用户数据类型
export interface UserData {
  fingerprints: MemoryFingerprint[];
  letters: EchoLetter[];
  resonatedFingerprints: string[]; // 产生共鸣的指纹ID列表
}
