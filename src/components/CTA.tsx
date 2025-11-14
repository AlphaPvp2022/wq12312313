import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle } from 'lucide-react';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        country: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
              Начните Свой Путь
            </div>
            <h2 className="text-5xl md:text-6xl font-light mb-6 font-serif">
              <span className="text-white">Ваше </span>
              <span className="bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent">
                Новое Будущее
              </span>
              <span className="text-white"> Ждёт</span>
            </h2>
            <p className="text-xl text-[#AAAAAA] mb-12 leading-relaxed">
              Получите бесплатную консультацию с нашими экспертами. Мы проанализируем ваши
              возможности и предложим оптимальный путь к гражданству.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-[#B49B6E] rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#B49B6E]" />
                </div>
                <div>
                  <h3 className="text-xl font-light text-white mb-2">
                    Бесплатная Первичная Консультация
                  </h3>
                  <p className="text-[#AAAAAA] text-sm">
                    30-минутная встреча с экспертом для оценки ваших перспектив
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-[#B49B6E] rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#B49B6E]" />
                </div>
                <div>
                  <h3 className="text-xl font-light text-white mb-2">
                    Предварительный Анализ Корней
                  </h3>
                  <p className="text-[#AAAAAA] text-sm">
                    Оценка вероятности успешного получения гражданства
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-[#B49B6E] rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#B49B6E]" />
                </div>
                <div>
                  <h3 className="text-xl font-light text-white mb-2">
                    Индивидуальный План Действий
                  </h3>
                  <p className="text-[#AAAAAA] text-sm">
                    Пошаговая стратегия с точными сроками и стоимостью
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#161616] border border-[#B49B6E] p-8">
              <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
                Свяжитесь с Нами
              </div>
              <div className="space-y-4">
                <a
                  href="mailto:info@citizenship.expert"
                  className="flex items-center gap-3 text-white hover:text-[#F0E68C] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#B49B6E]" />
                  <span>info@citizenship.expert</span>
                </a>
                <a
                  href="tel:+74951234567"
                  className="flex items-center gap-3 text-white hover:text-[#F0E68C] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#B49B6E]" />
                  <span>+7 (495) 123-45-67</span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-[#161616] border border-[#2a2a2a] p-10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#B49B6E]/5 to-transparent" />

              <div className="relative z-10">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="text-2xl font-light text-white mb-8 font-serif">
                      Запросить Консультацию
                    </div>

                    <div>
                      <label className="block text-sm text-[#AAAAAA] mb-2 uppercase tracking-wider">
                        Ваше Имя *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#101010] border border-[#2a2a2a] px-4 py-3 text-white focus:border-[#B49B6E] focus:outline-none transition-colors"
                        placeholder="Иван Петров"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-[#AAAAAA] mb-2 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#101010] border border-[#2a2a2a] px-4 py-3 text-white focus:border-[#B49B6E] focus:outline-none transition-colors"
                        placeholder="ivan@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-[#AAAAAA] mb-2 uppercase tracking-wider">
                        Телефон *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#101010] border border-[#2a2a2a] px-4 py-3 text-white focus:border-[#B49B6E] focus:outline-none transition-colors"
                        placeholder="+7 (999) 123-45-67"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-[#AAAAAA] mb-2 uppercase tracking-wider">
                        Интересующая Страна *
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#101010] border border-[#2a2a2a] px-4 py-3 text-white focus:border-[#B49B6E] focus:outline-none transition-colors"
                      >
                        <option value="">Выберите страну</option>
                        <option value="moldova">Молдова</option>
                        <option value="uae">ОАЭ</option>
                        <option value="romania">Румыния</option>
                        <option value="slovakia">Словакия</option>
                        <option value="spain">Испания</option>
                        <option value="other">Не определился</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-[#AAAAAA] mb-2 uppercase tracking-wider">
                        Дополнительная Информация
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full bg-[#101010] border border-[#2a2a2a] px-4 py-3 text-white focus:border-[#B49B6E] focus:outline-none transition-colors resize-none"
                        placeholder="Расскажите о ваших целях и ожиданиях..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] text-[#101010] font-medium tracking-wider uppercase flex items-center justify-center gap-3 hover:scale-105 hover:shadow-[0_0_30px_rgba(240,230,140,0.5)] transition-all duration-300"
                    >
                      <Send className="w-5 h-5" />
                      <span>Отправить Заявку</span>
                    </button>

                    <p className="text-xs text-[#AAAAAA] text-center">
                      Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-20">
                    <CheckCircle className="w-20 h-20 text-[#B49B6E] mx-auto mb-6" />
                    <h3 className="text-3xl font-light text-white mb-4 font-serif">
                      Заявка Отправлена!
                    </h3>
                    <p className="text-[#AAAAAA] leading-relaxed">
                      Наш специалист свяжется с вами в течение 24 часов для назначения консультации.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 bg-[#161616] border border-[#2a2a2a] p-6 text-center">
              <div className="text-sm text-[#AAAAAA] mb-2 uppercase tracking-wider">
                Конфиденциальность Гарантирована
              </div>
              <p className="text-xs text-[#AAAAAA]">
                Все данные защищены шифрованием. Мы подписываем NDA перед началом работы.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-32 text-center border-t border-[#2a2a2a] pt-12">
        <div className="text-[#AAAAAA] text-sm">
          <div className="mb-4">© 2024 Premium Citizenship Services. Все права защищены.</div>
          <div className="flex justify-center gap-8 text-xs">
            <a href="#" className="hover:text-[#B49B6E] transition-colors">
              Политика Конфиденциальности
            </a>
            <a href="#" className="hover:text-[#B49B6E] transition-colors">
              Условия Использования
            </a>
            <a href="#" className="hover:text-[#B49B6E] transition-colors">
              Контакты
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
