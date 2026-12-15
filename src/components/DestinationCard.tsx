import React from 'react';
import { Link } from 'react-router-dom';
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
    <div className="sl-card">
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
          <span className="sl-card-gem-badge">
            <i className="fa fa-diamond mr-1"></i>Hidden Gem
          </span>
        )}
      </div>
      <div className="sl-card-body">
        <div className="sl-card-location">
          <i className="fa fa-map-pin"></i> {formatDistrictName(dest.districtId)}
        </div>
        <h3 className="sl-card-title">{dest.name}</h3>
        <p className="sl-card-desc">{dest.shortDescription}</p>
        <div className="sl-card-footer">
          <span className="sl-card-meta">
            <i className="fa fa-clock-o mr-1"></i>
            {dest.visitingDuration || '2-3 Hours'}
          </span>
          <Link to={`/places/${dest.slug}`} className="btn btn-teal btn-sm">
            Explore Guide <i className="fa fa-arrow-right ml-1"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};
