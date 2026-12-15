import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowRight, Sparkles } from 'lucide-react';
import type { Destination } from '../types';
import { getCategoryById } from '../data';
import { resolveAssetPath, formatDistrictName } from '../utils/helpers';

interface DestinationCardProps {
  dest: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ dest }) => {
  const cat = getCategoryById(dest.category);
  const rawImg = dest.images && dest.images[0] ? dest.images[0].imageUrl : '';
  const imgUrl = resolveAssetPath(rawImg);

  return (
    <motion.div
      className="sl-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="sl-card-img-wrap">
        <img
          src={imgUrl}
          alt={dest.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.currentTarget;
            target.onerror = null;
            target.src = '/img/destinations/sigiriya-rock-fortress.jpg';
          }}
        />
        <span className="sl-card-badge">{cat ? cat.name : dest.category}</span>
        {dest.hiddenGem && (
          <span className="sl-card-gem-badge d-inline-flex align-items-center">
            <Sparkles size={12} className="mr-1" /> Hidden Gem
          </span>
        )}
      </div>
      <div className="sl-card-body">
        <div className="sl-card-location d-flex align-items-center">
          <MapPin size={13} className="mr-1 flex-shrink-0" />
          <span>{formatDistrictName(dest.districtId)}</span>
        </div>
        <h3 className="sl-card-title">{dest.name}</h3>
        <p className="sl-card-desc">{dest.shortDescription}</p>
        <div className="sl-card-footer">
          <span className="sl-card-meta d-inline-flex align-items-center">
            <Clock size={13} className="mr-1" />
            {dest.visitingDuration || '2-3 Hours'}
          </span>
          <Link to={`/places/${dest.slug}`} className="btn btn-teal btn-sm d-inline-flex align-items-center">
            Explore Guide <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
