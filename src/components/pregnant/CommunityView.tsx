import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  Heart,
  Bookmark,
  Share2,
  ShieldAlert,
  Plus,
  Send,
  Sparkles,
  AlertTriangle,
  User,
  Filter,
  CheckCircle2,
  Flag,
} from 'lucide-react';
import { CommunityTopic, CommunityPost } from '../../types';

export const CommunityView: React.FC = () => {
  const {
    communityPosts,
    addCommunityPost,
    toggleLikePost,
    toggleSavePost,
    addCommentToPost,
    flagPostForModeration,
    theme,
    language,
    pregnancyWeek,
  } = useApp();

  const isPink = theme === 'pink';

  // Topic filter
  const [selectedTopic, setSelectedTopic] = useState<CommunityTopic | 'all' | 'saved'>('all');

  // New post modal
  const [showNewPostModal, setShowNewPostModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTopic, setNewTopic] = useState<CommunityTopic>('weeks');
  const [newPostType, setNewPostType] = useState<'experience' | 'question'>('experience');
  const [newNickname, setNewNickname] = useState('Анашым_Айсұлу');

  // Comment input per post
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  // Moderation flag modal
  const [flaggingPostId, setFlaggingPostId] = useState<string | null>(null);
  const [flagReason, setFlagReason] = useState('Медициналық қауіпті немесе өздігінен ем тағайындайтын кеңес');

  const topicsList: { id: CommunityTopic | 'all' | 'saved'; label: string; icon: string }[] = [
    { id: 'all', label: language === 'kk' ? 'Барлық жазбалар' : 'Все посты', icon: '✨' },
    { id: 'weeks', label: language === 'kk' ? 'Жүктілік апталарым' : 'Сроки беременности', icon: '🗓️' },
    { id: 'nutrition', label: language === 'kk' ? 'Тамақтану және әдеттер' : 'Питание и привычки', icon: '🥗' },
    { id: 'sleep', label: language === 'kk' ? 'Ұйқы мен демалыс' : 'Сон и отдых', icon: '🌙' },
    { id: 'mood', label: language === 'kk' ? 'Көңіл күй және қолдау' : 'Эмоции и поддержка', icon: '💖' },
    { id: 'hospital', label: language === 'kk' ? 'Перзентханаға дайындық' : 'Сумка в роддом', icon: '🏥' },
    { id: 'saved', label: language === 'kk' ? 'Сақталғандарым 🔖' : 'Закладки 🔖', icon: '🔖' },
  ];

  const filteredPosts = communityPosts.filter((p) => {
    if (selectedTopic === 'all') return true;
    if (selectedTopic === 'saved') return p.isSaved;
    return p.topic === selectedTopic;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    addCommunityPost({
      title: newTitle.trim(),
      content: newContent.trim(),
      topic: newTopic,
      postType: newPostType,
      authorNickname: newNickname.trim() || 'Анашым_Айсұлу',
    });

    setNewTitle('');
    setNewContent('');
    setShowNewPostModal(false);
  };

  const handleSendComment = (postId: string) => {
    if (!commentText.trim()) return;
    addCommentToPost(postId, commentText.trim(), 'Анашым_Айсұлу');
    setCommentText('');
  };

  const handleConfirmFlag = () => {
    if (!flaggingPostId) return;
    flagPostForModeration(flaggingPostId, flagReason);
    setFlaggingPostId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Community Header Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-xs transition-all relative overflow-hidden ${
          isPink
            ? 'bg-linear-to-br from-rose-50/90 via-pink-50/60 to-purple-50/50 border-rose-150'
            : 'bg-linear-to-br from-sky-50/90 via-indigo-50/60 to-blue-50/50 border-sky-150'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xl">🌸</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
                {language === 'kk' ? '«Аналар ортасы» қауымдастығы' : 'Сообщество «Круг матерей»'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium max-w-xl">
              {language === 'kk'
                ? 'Жүкті әйелдердің шынайы тәжірибе алмасу алаңы. Сұрақ қойыңыз, қолдау білдіріңіз немесе өз бақытты күндеріңізбен бөлісіңіз.'
                : 'Пространство поддержки и обмена опытом будущих мам. Задавайте вопросы и делитесь эмоциями.'}
            </p>
          </div>

          <button
            onClick={() => setShowNewPostModal(true)}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold text-white shadow-sm flex items-center gap-2 transition-all hover:scale-102 cursor-pointer shrink-0 ${
              isPink
                ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'kk' ? 'Жазба жариялау' : 'Написать пост'}</span>
          </button>
        </div>

        {/* Safety & Medical Disclaimers */}
        <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              {language === 'kk'
                ? 'Қауымдастықтағы пікірлер жеке тәжірибе ғана — медициналық тағайындау емес. Дәрігеріңізбен кеңесіңіз.'
                : 'Мнения в сообществе — это личный опыт, не заменяющий назначений врача.'}
            </span>
          </div>
          <span className="text-emerald-700 bg-white/80 px-2 py-0.5 rounded-full border border-emerald-200 font-bold shrink-0">
            Жеке күнделік пен құжаттар толық жабық ✓
          </span>
        </div>
      </div>

      {/* Topics Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {topicsList.map((top) => (
          <button
            key={top.id}
            onClick={() => setSelectedTopic(top.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedTopic === top.id
                ? isPink
                  ? 'bg-rose-500 text-white shadow-2xs'
                  : 'bg-sky-500 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/80'
            }`}
          >
            <span>{top.icon}</span>
            <span>{top.label}</span>
          </button>
        ))}
      </div>

      {/* Community Feed */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center text-xs text-slate-400 italic">
            {language === 'kk' ? 'Бұл бөлімде әзірге жазбалар жоқ' : 'В этом разделе пока нет постов'}
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isFlagged = post.isFlaggedForModeration;

            return (
              <div
                key={post.id}
                className={`bg-white rounded-3xl p-6 border shadow-xs transition-all space-y-4 ${
                  isFlagged
                    ? 'border-amber-300 bg-amber-50/20'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                {/* Post Author Info & Type Tag */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs ${
                        isPink ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {post.authorNickname.slice(0, 2)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-800">
                          {post.authorNickname}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {post.authorWeek}-апта
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400">{post.createdAt}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        post.postType === 'experience'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {post.postType === 'experience'
                        ? (language === 'kk' ? 'Жеке тәжірибе' : 'Личный опыт')
                        : (language === 'kk' ? 'Сұрақ' : 'Вопрос')}
                    </span>

                    {/* Flag / Moderation trigger */}
                    <button
                      onClick={() => setFlaggingPostId(post.id)}
                      className="p-1.5 text-slate-300 hover:text-amber-600 rounded-lg transition-colors cursor-pointer"
                      title={language === 'kk' ? 'Модерацияға жіберу' : 'Пожаловаться'}
                    >
                      <Flag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Moderation notice if flagged */}
                {isFlagged && (
                  <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>
                      {language === 'kk'
                        ? 'Бұл жазба пайдаланушы шағымы бойынша модерация тексеруіне белгіленген.'
                        : 'Этот пост отправлен на проверку модераторами по жалобе.'}
                    </span>
                  </div>
                )}

                {/* Title & Content */}
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 mb-1.5">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>
                </div>

                {/* Reactions & Comment Bar */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    {/* Like / "Қолдаймын" */}
                    <button
                      onClick={() => toggleLikePost(post.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                        post.isLiked
                          ? 'bg-rose-100 text-rose-700 shadow-2xs'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                      <span>{language === 'kk' ? 'Қолдаймын' : 'Поддерживаю'} ({post.likesCount})</span>
                    </button>

                    {/* Comments toggle */}
                    <button
                      onClick={() =>
                        setActiveCommentPostId(
                          activeCommentPostId === post.id ? null : post.id
                        )
                      }
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-slate-500" />
                      <span>{language === 'kk' ? 'Пікірлер' : 'Комментарии'} ({post.comments.length})</span>
                    </button>
                  </div>

                  {/* Bookmark Save */}
                  <button
                    onClick={() => toggleSavePost(post.id)}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                      post.isSaved
                        ? 'bg-amber-50 border-amber-300 text-amber-700'
                        : 'border-slate-200 text-slate-400 hover:text-slate-600'
                    }`}
                    title="Сақтау"
                  >
                    <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                </div>

                {/* Comments Section (Expanded) */}
                {activeCommentPostId === post.id && (
                  <div className="pt-3 border-t border-slate-100 space-y-3 bg-slate-50/70 p-4 rounded-2xl animate-in fade-in">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {language === 'kk' ? 'Пікірлер тізімі:' : 'Комментарии:'}
                    </h4>

                    {post.comments.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">
                        {language === 'kk' ? 'Әзірге пікір жоқ. Алғашқы болып жазыңыз!' : 'Пока нет комментариев.'}
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {post.comments.map((comm) => (
                          <div
                            key={comm.id}
                            className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1 shadow-2xs"
                          >
                            <div className="flex items-center justify-between text-slate-700">
                              <span className="font-extrabold">{comm.authorNickname} ({comm.authorWeek}-апта)</span>
                              <span className="text-[10px] text-slate-400">{comm.createdAt}</span>
                            </div>
                            <p className="text-slate-600 leading-relaxed">{comm.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* New comment input */}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendComment(post.id)}
                        placeholder={
                          language === 'kk'
                            ? 'Жылы лебіз немесе кеңес жазыңыз...'
                            : 'Напишите поддерживающий комментарий...'
                        }
                        className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-400"
                      />
                      <button
                        onClick={() => handleSendComment(post.id)}
                        className={`p-2 rounded-xl text-white font-bold cursor-pointer ${
                          isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* MODAL: New Post */}
      {showNewPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-lg p-6 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-800">
                {language === 'kk' ? '«Аналар ортасына» жазба жариялау' : 'Создать пост в сообществе'}
              </h3>
              <button
                onClick={() => setShowNewPostModal(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3.5 text-xs">
              {/* Alias / Nickname */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Лақап атыңыз (Никнейм):' : 'Ваш псевдоним:'}
                </label>
                <input
                  type="text"
                  value={newNickname}
                  onChange={(e) => setNewNickname(e.target.value)}
                  placeholder="Анашым_Айсұлу"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-bold"
                />
              </div>

              {/* Post type */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Жазба түрі:' : 'Тип публикации:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewPostType('experience')}
                    className={`p-2.5 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                      newPostType === 'experience'
                        ? 'bg-purple-100 border-purple-400 text-purple-900'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    ✨ {language === 'kk' ? 'Жеке тәжірибе' : 'Личный опыт'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewPostType('question')}
                    className={`p-2.5 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                      newPostType === 'question'
                        ? 'bg-blue-100 border-blue-400 text-blue-900'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    ❓ {language === 'kk' ? 'Сұрақ қою' : 'Задать вопрос'}
                  </button>
                </div>
              </div>

              {/* Topic */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Тақырып:' : 'Тема:'}
                </label>
                <select
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value as CommunityTopic)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-medium"
                >
                  <option value="weeks">Жүктілік апталарым 🗓️</option>
                  <option value="nutrition">Тамақтану және күнделікті әдеттер 🥗</option>
                  <option value="sleep">Ұйқы мен демалыс 🌙</option>
                  <option value="mood">Көңіл күй және қолдау 💖</option>
                  <option value="hospital">Перзентханаға дайындық 🏥</option>
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Тақырыбы:' : 'Заголовок:'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={
                    language === 'kk'
                      ? 'Мысалы: 3-триместрдегі серуендеу тәжірибем...'
                      : 'Например: Мой опыт прогулок в 3-м триместре...'
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Мәтіні:' : 'Текст сообщения:'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder={
                    language === 'kk'
                      ? 'Өз тәжірибеңізбен немесе сұрағыңызбен бөлісіңіз...'
                      : 'Поделитесь своими мыслями или вопросом...'
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 leading-relaxed"
                />
              </div>

              {/* Safety note */}
              <p className="text-[10px] text-slate-400 italic leading-relaxed">
                {language === 'kk'
                  ? 'Ескерту: Дәрі тағайындауға үндемейтін және жеке медициналық құжаттарды қамтымайтын жазбалар ғана қабылданады.'
                  : 'Запрещены назначение медицинских препаратов и публикация чужих клинических данных.'}
              </p>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="px-3 py-2 rounded-xl text-slate-500 font-bold hover:bg-slate-100"
                >
                  {language === 'kk' ? 'Болдырмау' : 'Отмена'}
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded-xl text-white font-bold shadow-xs cursor-pointer ${
                    isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                  }`}
                >
                  {language === 'kk' ? 'Жариялау' : 'Опубликовать'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Flag Post for Moderation */}
      {flaggingPostId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md p-6 space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>{language === 'kk' ? 'Модерацияға шағым жіберу' : 'Отправить жалобу модераторам'}</span>
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'kk'
                ? 'Егер жазбада қауіпті емдеу тәсілдері, өздігінен дәрі ішуге шақыру немесе жағымсыз мазмұн болса, себебін көрсетіңіз:'
                : 'Укажите причину, если пост содержит опасные медицинские советы или недостоверную информацию:'}
            </p>

            <div className="space-y-2 text-xs">
              {[
                'Медициналық қауіпті немесе өздігінен ем тағайындайтын кеңес',
                'Дәрі-дәрмекті дәрігерсіз ішуге үндеу',
                'Жалған немесе жаңылыстыратын ақпарат',
                'Этикалық емес сөздер',
              ].map((reason, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer text-slate-700"
                >
                  <input
                    type="radio"
                    name="flagReason"
                    checked={flagReason === reason}
                    onChange={() => setFlagReason(reason)}
                    className="accent-rose-500"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 text-xs font-bold">
              <button
                onClick={() => setFlaggingPostId(null)}
                className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                {language === 'kk' ? 'Болдырмау' : 'Отмена'}
              </button>
              <button
                onClick={handleConfirmFlag}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-xs cursor-pointer"
              >
                {language === 'kk' ? 'Шағымды растау' : 'Отправить жалобу'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
