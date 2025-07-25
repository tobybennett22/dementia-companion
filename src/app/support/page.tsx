import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Users, Globe } from "lucide-react";

const supportServices = [
  {
    category: "National Helplines",
    icon: Phone,
    services: [
      { name: "Alzheimer's Association Helpline", contact: "1-800-272-3900 (24/7)", description: "Provides reliable information and support to all those who need assistance." },
      { name: "Dementia Society of America", contact: "1-800-336-3684", description: "Offers guidance, answers to questions, and connections to local resources." },
    ]
  },
  {
    category: "Support Groups",
    icon: Users,
    services: [
      { name: "Local Community Center Group", contact: "Check local listings", description: "In-person groups for sharing experiences and receiving peer support." },
      { name: "Family Caregiver Alliance Groups", contact: "Online Directory", description: "Offers both in-person and online support for caregivers of adults with chronic conditions." },
    ]
  },
  {
    category: "Online Resources",
    icon: Globe,
    services: [
      { name: "Alzheimer's and Related Dementias Education (ADEAR)", contact: "adea.nia.nih.gov", description: "The National Institute on Aging's resource for dementia information." },
      { name: "Teepa Snow's Positive Approach to Care", contact: "teepasnow.com", description: "Provides training and resources for caregivers based on a positive approach." },
    ]
  }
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
                {categoryItem.services.map(service => (
                  <div key={service.name} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-accent font-medium">{service.contact}</p>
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
