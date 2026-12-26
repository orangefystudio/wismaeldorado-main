import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslations } from "@/lib/translations";

const NotFound = () => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-heading font-semibold text-primary mb-4">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold mb-4">
            {t.notFound.title}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {t.notFound.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 rounded-xl px-7 h-12">
            <Link to="/">
              <Home className="mr-2 w-4 h-4" />
              {t.notFound.backHome}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl px-7 h-12">
            <Link to="/rooms">
              <ArrowLeft className="mr-2 w-4 h-4" />
              {t.notFound.viewRooms}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
