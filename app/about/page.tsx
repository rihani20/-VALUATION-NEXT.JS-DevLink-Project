import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'DevLink Product Manager',
  description: 'Présentation du projet DevLink Product Manager',
};

const ProjectPage = () => {
  return (
    <section className="fix-height m-auto">
      <h1 className="text-3xl font-bold text-gray-800 p-5">
        🎯 Objectif du projet
      </h1>

      <p className="px-5 text-gray-600 text-lg leading-relaxed">
        Le projet <strong>DevLink Product Manager</strong> a pour objectif de mettre en place 
        une <strong>structure complète de pages</strong> dans une application moderne développée avec <strong>Next.js</strong>. 
        Il s’agit d’une base solide pour la gestion de produits, permettant d’explorer le routage, la composition de composants 
        et la communication avec des API.
      </p>

      <h2 className="text-2xl font-semibold text-gray-800 mt-8 px-5">
        ⚙️ Technologies utilisées
      </h2>

      <ul className="list-disc px-10 text-gray-600 text-lg leading-relaxed">
        <li><strong>Next.js</strong> – Framework principal pour la structure et le rendu côté serveur (SSR).</li>
        <li><strong>React.js</strong> – Bibliothèque JavaScript pour la création d’interfaces dynamiques et modulaires.</li>
        <li><strong>Tailwind CSS</strong> – Framework CSS utilitaire pour une mise en page rapide et responsive.</li>
        <li><strong>API Routes</strong> – Pour la gestion des requêtes et de la logique serveur directement dans le projet.</li>
        <li><strong>TypeScript</strong> (optionnel) – Pour un code plus robuste et typé.</li>
      </ul>

      <p className="px-5 text-gray-600 text-lg mt-6">
        En résumé, ce projet vise à construire une application complète et bien structurée, 
        combinant <strong>Next.js</strong>, <strong>React</strong>, <strong>Tailwind CSS</strong> et les 
        <strong> API intégrées</strong> pour offrir un socle professionnel à la gestion de produits.
      </p>
    </section>
  );
};

export default ProjectPage;
