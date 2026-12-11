import { Briefcase, Calendar, GraduationCap, HomeIcon, MailIcon, Phone, User2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { PortraitImage } from '@hoigreen/ui/components/shared/portrait-image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@hoigreen/ui/components/ui/tabs';
import { certifications, education, experience, honors, languages, skillGroups } from '@/content/about';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import type { Period } from '@/content/types';

function InfoGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-12 flex flex-col gap-y-2">
      <h4 className="text-primary">{title}</h4>
      <div className="border-b" />
      {children}
    </div>
  );
}

function Timeline({ items }: { items: { key: string; title: string; subtitle: string; period: string }[] }) {
  return (
    <ol className="flex flex-col gap-y-8">
      {items.map((item) => (
        <li key={item.key} className="group flex gap-x-8">
          <div className="bg-border relative ml-2 h-[84px] w-px">
            <div className="bg-primary absolute -left-[5px] size-[11px] rounded-full transition-all duration-300 group-hover:translate-y-[84px]" />
          </div>
          <div>
            <div className="mb-2 text-xl font-semibold">{item.title}</div>
            <div className="text-muted-foreground mb-4 text-lg leading-none">{item.subtitle}</div>
            <div className="text-base">{item.period}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

const formatPeriod = ({ from, to }: Period) => `${from} - ${to ?? 'now'}`;

export function AboutSection() {
  const info = [
    { icon: <User2 size={20} />, text: site.name },
    { icon: <Phone size={20} />, text: profile.phone },
    { icon: <MailIcon size={20} />, text: profile.email },
    { icon: <Calendar size={20} />, text: profile.birthday },
    { icon: <GraduationCap size={20} />, text: profile.status },
    { icon: <HomeIcon size={20} />, text: profile.location },
  ];

  return (
    <section className="py-12 xl:py-24">
      <div className="container">
        <h2 className="section-title mx-auto mb-8 xl:mb-16">About me</h2>

        <div className="flex flex-col xl:flex-row">
          <div className="relative hidden flex-1 xl:flex">
            <PortraitImage
              src="/about/developer.png"
              alt="Portrait of Truong Quoc Hoi"
              sizes="505px"
              className="h-[505px] w-[505px] bg-[url(/about/shape-light.svg)] dark:bg-[url(/about/shape-dark.svg)]"
            />
          </div>

          <div className="flex-1">
            <Tabs defaultValue="personal">
              <TabsList className="grid h-auto w-full xl:max-w-2xl xl:grid-cols-3 xl:border dark:border-none">
                <TabsTrigger className="px-4" value="personal">
                  Personal Information
                </TabsTrigger>
                <TabsTrigger className="px-4" value="qualifications">
                  Qualification Information
                </TabsTrigger>
                <TabsTrigger className="px-4" value="skills">
                  Skills Information
                </TabsTrigger>
              </TabsList>

              <div className="mt-12 text-lg xl:mt-8">
                <TabsContent value="personal">
                  <div className="text-center xl:text-left">
                    <h3 className="h3 mb-4 uppercase">Let me introduce myself</h3>
                    <p className="subtitle mx-auto max-w-xl xl:mx-0">
                      I specialize in creating intuitive websites with cutting-edge technology, building great functionalities to
                      deliver a dynamic and engaging user experience.
                    </p>

                    <ul className="mb-12 grid gap-4 xl:grid-cols-2">
                      {info.map((item) => (
                        <li key={item.text} className="mx-auto flex items-center gap-x-4 xl:mx-0">
                          <span className="text-primary">{item.icon}</span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>

                    <InfoGroup title="Honors & Awards">
                      {honors.map((honor) => (
                        <div key={honor.name} className="flex justify-between gap-4">
                          <div className="flex grow flex-col gap-y-2">
                            <div className="font-semibold">{honor.name}</div>
                            <p className="text-muted-foreground text-sm italic">{honor.description}</p>
                          </div>
                          <div className="min-w-24 shrink-0">{honor.amount}</div>
                        </div>
                      ))}
                    </InfoGroup>

                    <InfoGroup title="Language Skills">
                      {languages.map((language) => (
                        <div key={language}>{language}</div>
                      ))}
                    </InfoGroup>

                    <InfoGroup title="Certifications">
                      {certifications.map((certification) => (
                        <div key={certification.name} className="flex items-center justify-between">
                          <div>{certification.name}</div>
                          <p className="italic">{certification.year}</p>
                        </div>
                      ))}
                    </InfoGroup>
                  </div>
                </TabsContent>

                <TabsContent value="qualifications">
                  <h3 className="h3 mb-8 text-center uppercase xl:text-left">My Beauty Journey</h3>
                  <div className="flex flex-col gap-6 xl:gap-12">
                    <div className="flex flex-col gap-y-6">
                      <div className="text-primary flex items-center gap-x-4 text-[22px]">
                        <GraduationCap size={28} />
                        <h4 className="capitalize">Education</h4>
                      </div>
                      <Timeline
                        items={education.map((item) => ({
                          key: item.school,
                          title: item.school,
                          subtitle: item.degree,
                          period: formatPeriod(item.period),
                        }))}
                      />
                    </div>

                    <div className="flex flex-col gap-y-6">
                      <div className="text-primary flex items-center gap-x-4 text-[22px]">
                        <Briefcase size={28} />
                        <h4 className="capitalize">Experience</h4>
                      </div>
                      <Timeline
                        items={experience.map((item) => ({
                          key: item.company,
                          title: item.company,
                          subtitle: item.position,
                          period: formatPeriod(item.period),
                        }))}
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="skills">
                  <div className="text-center xl:text-left">
                    <h3 className="h3 mb-8">My Skills</h3>
                    <div className="grid grid-cols-1 xl:grid-cols-2">
                      {skillGroups.map((group) => (
                        <div key={group.title} className="mb-16">
                          <h4 className="text-primary mb-2 text-xl font-semibold">{group.title}</h4>
                          <div className="mb-4 border-b" />
                          <ul>
                            {group.items.map((skill) => (
                              <li key={skill}>{skill}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
