import React from 'react';
import { OptionItem } from './types';
import { 
  Users, MessageCircle, Smile, HandHeart, 
  XCircle, ThumbsUp, Frown, Megaphone,
  Briefcase, ShieldCheck, Crown, Sparkles, UserX,
  Camera
} from 'lucide-react';

export const SCENARIOS: OptionItem[] = [
  { id: 'meeting', label: '开会发言', icon: <Users size={20} />, description: '汇报、提问或总结' },
  { id: 'group_chat', label: '群聊回复', icon: <MessageCircle size={20} />, description: '日常接话、捧场' },
  { id: 'moments', label: '朋友圈', icon: <Camera size={20} />, description: '发圈配文或神评论' },
  { id: 'euphemism', label: '委婉表达', icon: <Smile size={20} />, description: '有些话不好直说' },
  { id: 'greeting', label: '寒暄客套', icon: <HandHeart size={20} />, description: '初次见面或尬聊' },
  { id: 'reject', label: '拒绝邀请', icon: <XCircle size={20} />, description: '不想去又不想得罪人' },
  { id: 'agree', label: '表示认同', icon: <ThumbsUp size={20} />, description: '赞同观点、支持' },
  { id: 'dissatisfy', label: '表达不满', icon: <Frown size={20} />, description: '温和或严肃地抗议' },
  { id: 'apology', label: '道歉', icon: <Megaphone size={20} />, description: '做错事求原谅' },
];

export const STYLES: OptionItem[] = [
  { id: 'professional', label: '委婉专业', icon: <Briefcase size={20} />, description: '职场标准，滴水不漏' },
  { id: 'firm', label: '态度坚定', icon: <ShieldCheck size={20} />, description: '不卑不亢，不仅退' },
  { id: 'leader', label: '领导口吻', icon: <Crown size={20} />, description: '高屋建瓴，格局打开' },
  { id: 'abstract', label: '抽象搞笑', icon: <Sparkles size={20} />, description: '发疯文学，阴阳怪气' },
  { id: 'humorous', label: '幽默自黑', icon: <UserX size={20} />, description: '放低姿态，轻松化解' },
];