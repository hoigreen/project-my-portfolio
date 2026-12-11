import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@hoigreen/ui/components/ui/card';
import { roles } from '@/content/roles';
import { cn } from '@hoigreen/ui/lib/utils';

export function RolesSection() {
  return (
    <section className="my-12 xl:mb-36">
      <div className="container">
        <div className="mb-24 flex flex-col items-center justify-center gap-4">
          <h2 className="section-title mx-auto text-center">My Roles</h2>
          <p className="text-center text-lg">All roles I have been involved in with ambition and passion.</p>
        </div>

        <div className="grid grid-cols-1 justify-center gap-y-12 xl:grid-cols-2 xl:gap-x-8 xl:gap-y-24">
          {roles.map(({ icon: Icon, title, description }, index) => (
            <Card
              key={title}
              className={cn('relative flex h-[340px] w-full flex-col items-center pt-16 pb-10', index === 0 && 'xl:col-span-2')}
            >
              <CardHeader className="text-primary absolute -top-[60px]">
                <div className="flex h-20 w-[140px] items-center justify-center">
                  <Icon size={80} strokeWidth={0.8} className="bg-background" aria-hidden />
                </div>
              </CardHeader>
              <CardContent className="text-center">
                <CardTitle className="mb-8">{title}</CardTitle>
                <CardDescription className="text-sm md:text-lg">{description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
