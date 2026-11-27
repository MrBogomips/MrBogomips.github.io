---
title: "Agenti affiancati nei pannelli di Herdr"
description: "Come herdr-tools apre un pannello per ogni agente, segue ciò che ciascuno scrive e lascia girare i compiti lunghi mentre lavori altrove."
published: 2026-11-12
tags: [herdr, agents]
topic: Agenti
emphasis: pannelli di Herdr
product: herdr-tools
---

Un multiplexer di terminale divide già lo schermo; quello che gli manca è l'idea di agente.
herdr-tools aggiunge un comando per ogni compito: avviare un agente in un nuovo pannello, seguirne
l'output o fermarlo in modo pulito.

## Un pannello per agente

Ogni agente ha il suo pannello e la sua cartella di lavoro, così due agenti non scrivono mai sugli
stessi file. Il titolo del pannello mostra che cosa sta facendo l'agente.

## Seguire l'output

`herdr-tools follow` si collega a un pannello e stampa ciò che l'agente scrive, senza togliergli la
tastiera.
