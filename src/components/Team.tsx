import { Briefcase, GraduationCap, Award } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  specialization: string;
  experience: string;
  achievements: string;
  education: string;
}

const team: TeamMember[] = [
  {
    name: 'Др. Александр Волков',
    role: 'Главный Генетик',
    specialization: 'Молекулярная генетика и этногеномика',
    experience: '15+ лет в генетических исследованиях',
    achievements: '200+ успешных ДНК-анализов для гражданства',
    education: 'PhD, Институт молекулярной генетики РАН',
  },
  {
    name: 'Мария Ковальская',
    role: 'Директор по Архивам',
    specialization: 'Генеалогия и архивные исследования',
    experience: '12+ лет работы с европейскими архивами',
    achievements: 'Восстановлено 500+ родословных',
    education: 'Магистр истории, МГУ',
  },
  {
    name: 'Др. Виктор Петренко',
    role: 'Юридический Директор',
    specialization: 'Международное миграционное право',
    experience: '18+ лет юридической практики',
    achievements: '98% успешных дел по гражданству',
    education: 'Кандидат юридических наук, МГИМО',
  },
  {
    name: 'Елена Соколова',
    role: 'Менеджер Проектов',
    specialization: 'Координация процессов получения гражданства',
    experience: '10+ лет в миграционных услугах',
    achievements: '300+ семей получили гражданство',
    education: 'MBA, Высшая школа экономики',
  },
];

export default function Team() {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
            Экспертная Команда
          </div>
          <h2 className="text-5xl md:text-6xl font-light mb-6 font-serif">
            <span className="text-white">Профессионалы </span>
            <span className="bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent">
              Мирового Класса
            </span>
          </h2>
          <p className="text-xl text-[#AAAAAA] max-w-2xl mx-auto font-light">
            Генетики, историки и юристы с безупречной репутацией
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative bg-[#161616] border border-[#2a2a2a] p-10 transition-all duration-500 hover:border-[#B49B6E] hover:shadow-[0_0_40px_rgba(180,155,110,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#B49B6E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 border-2 border-[#B49B6E] rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#B49B6E] transition-colors duration-300">
                    <div className="text-3xl font-light text-[#B49B6E] group-hover:text-[#101010] transition-colors duration-300">
                      {member.name.charAt(0)}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-light mb-2 text-white group-hover:text-[#F0E68C] transition-colors duration-300">
                      {member.name}
                    </h3>
                    <div className="text-[#B49B6E] text-sm tracking-wider uppercase mb-3">
                      {member.role}
                    </div>
                    <p className="text-[#AAAAAA] text-sm leading-relaxed">
                      {member.specialization}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-[#B49B6E] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[#AAAAAA] mb-1 uppercase tracking-wider">
                        Опыт
                      </div>
                      <div className="text-white text-sm">{member.experience}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#B49B6E] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[#AAAAAA] mb-1 uppercase tracking-wider">
                        Достижения
                      </div>
                      <div className="text-white text-sm">{member.achievements}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-[#B49B6E] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[#AAAAAA] mb-1 uppercase tracking-wider">
                        Образование
                      </div>
                      <div className="text-white text-sm">{member.education}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#2a2a2a]">
                  <button className="text-[#B49B6E] text-sm tracking-wider uppercase hover:text-[#F0E68C] transition-colors duration-300">
                    Связаться со Специалистом →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#161616] border border-[#B49B6E] p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
              Гарантия Качества
            </div>
            <h3 className="text-3xl font-light mb-6 text-white font-serif">
              Мы работаем только с проверенными специалистами
            </h3>
            <p className="text-[#AAAAAA] leading-relaxed mb-8">
              Каждый член нашей команды имеет международную аккредитацию, подтвержденную
              квалификацию и безупречную репутацию. Мы несем полную ответственность за качество
              наших услуг и гарантируем конфиденциальность на каждом этапе.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div>
                <div className="text-4xl font-light text-[#F0E68C] mb-2">45+</div>
                <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">
                  Специалистов
                </div>
              </div>
              <div className="w-px bg-[#B49B6E]" />
              <div>
                <div className="text-4xl font-light text-[#F0E68C] mb-2">2000+</div>
                <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">Клиентов</div>
              </div>
              <div className="w-px bg-[#B49B6E]" />
              <div>
                <div className="text-4xl font-light text-[#F0E68C] mb-2">18</div>
                <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">Лет Опыта</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
