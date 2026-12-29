import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { programs } from '../data/programs';
import './ProgramListGrid.css';

export function ProgramListGrid() {
  return (
    <div className="program-grid">
      {programs.map((program, index) => {
        const isFeaturedAnchor = index === programs.length - 1;
        return (
          <Link
            key={program.slug}
            to={`/programs/${program.slug}`}
            className={`program-card ${isFeaturedAnchor ? 'program-card--anchor' : ''}`}
          >
            <div className="program-card__top">
              <span className="program-card__number">{program.number}</span>
              <h3 className="program-card__title">{program.title}</h3>
              <p className="program-card__desc">{program.shortDescription}</p>
            </div>
            <span className="program-card__cta">
              <span>View Details</span>
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
