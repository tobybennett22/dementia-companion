import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Users, Globe, ExternalLink } from "lucide-react";

interface SupportItem {
  name: string;
  contact: string;
  href?: string;
  isExternal?: boolean;
  description: string;
}

interface SupportCategory {
  category: string;
  icon: typeof Phone;
  services: SupportItem[];
}

const supportServices: SupportCategory[] = [
  {
    category: "National Helplines",
    icon: Phone,
    services: [
      {
        name: "Alzheimer's Association Helpline",
        contact: "1-800-272-3900 (24/7)",
        href: "tel:18002723900",
        description: "Provides reliable information and support to all those who need assistance.",
      },
      {
        name: "Dementia Society of America",
        contact: "1-800-336-3684",
        href: "tel:18003363684",
        description: "Offers guidance, answers to questions, and connections to local resources.",
      },
    ],
  },
  {
    category: "Support Groups",
    icon: Users,
    services: [
      {
        name: "Local Community Center Group",
        contact: "Check local listings",
        description: "In-person groups for sharing experiences and receiving peer support.",
      },
      {
        name: "Family Caregiver Alliance Groups",
        contact: "caregiver.org",
        href: "https://www.caregiver.org",
        isExternal: true,
        description: "Offers both in-person and online support for caregivers of adults with chronic conditions.",
      },
    ],
  },
  {
    category: "Online Resources",
    icon: Globe,
    services: [
      {
        name: "National Institute on Aging: Alzheimer's & Dementia",
        contact: "nia.nih.gov/health/alzheimers-and-dementia",
        href: "https://www.nia.nih.gov/health/alzheimers-and-dementia",
        isExternal: true,
        description: "Evidence-based guides and research updates from the National Institutes of Health.",
      },
      {
        name: "Teepa Snow's Positive Approach to Care",
        contact: "teepasnow.com",
        href: "https://teepasnow.com",
        isExternal: true,
        description: "Provides training and resources for caregivers based on a positive approach.",
      },
    ],
  },
];

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Support Directory
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find local and national support services, including helplines, support groups, and memory clinics. You are not alone.
        </p>
      </div>

      <div className="space-y-8">
        {supportServices.map((categoryItem) => (
          <Card key={categoryItem.category}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <categoryItem.icon className="w-8 h-8 text-accent" />
                <CardTitle className="font-headline">{categoryItem.category}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border">
                {categoryItem.services.map((service) => (
                  <div key={service.name} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-semibold">{service.name}</h3>
                    {service.href ? (
                      <a
                        href={service.href}
                        target={service.isExternal ? "_blank" : undefined}
                        rel={service.isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 text-sm text-accent font-medium underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        <span>{service.contact}</span>
                        {service.isExternal && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
                      </a>
                    ) : (
                      <p className="text-sm text-accent font-medium">{service.contact}</p>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
