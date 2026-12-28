'use client'
import React from "react";
import { AVIS_GOOGLE } from "@/lib/siteData";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import GoogleReviews from "@/components/home/GoogleReviews";
import CTABand from "@/components/shared/CTABand";
import { Star } from "lucide-react";

export default function Avis() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Avis Clients" }]} />

      <section className="bg-accent py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Avis Clients — Couvreur Haute-Savoie
          </h1>
          <p className="text-white/70 text-lg mb-6">
            Ce que nos clients de Haute-Savoie écrivent sur notre fiche Google.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-white font-heading font-bold text-2xl">{AVIS_GOOGLE}</span>
          </div>
        </div>
      </section>

      <GoogleReviews tous />

      <CTABand title="Rejoignez nos clients satisfaits" />
    </>
  );
}