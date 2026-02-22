import { User, School, Users, MapPin, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutMe() {
  const personalDetails = [
    {
      icon: User,
      label: 'Name',
      value: 'Mukul',
    },
    {
      icon: BookOpen,
      label: 'Class',
      value: '9th',
    },
    {
      icon: School,
      label: 'School Name',
      value: 'Bhaila Inter College',
    },
    {
      icon: Users,
      label: "Father's Name",
      value: 'Aklesh Kumar',
    },
    {
      icon: MapPin,
      label: 'Village Name',
      value: 'Beoband Kurdi',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-primary/5 border-b">
        <div className="container max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
            <User className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            About Me
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn more about the developer behind Farm Insights
          </p>
        </div>
      </section>

      {/* Personal Details Section */}
      <section className="py-12 px-4">
        <div className="container max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="border-b bg-card/50">
              <CardTitle className="text-2xl font-display">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid gap-6 md:grid-cols-2">
                {personalDetails.map((detail, index) => {
                  const Icon = detail.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-muted-foreground mb-1">
                          {detail.label}
                        </p>
                        <p className="text-lg font-semibold text-foreground break-words">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Additional Info Card */}
          <Card className="mt-8 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <School className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    About This Project
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Farm Insights is a comprehensive agricultural platform designed to help farmers
                    make informed decisions about crop profitability, market forecasts, and farming
                    education. This project combines modern web technologies with practical farming
                    knowledge to empower the agricultural community.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
