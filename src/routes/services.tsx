import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/ServicesPage";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});
