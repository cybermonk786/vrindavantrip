import React from "react";
import JsonLd from "./JsonLd";
import { getTravelAgencySchema } from "@/lib/schema";

export default function OrganizationSchema() {
  return <JsonLd data={getTravelAgencySchema()} />;
}
