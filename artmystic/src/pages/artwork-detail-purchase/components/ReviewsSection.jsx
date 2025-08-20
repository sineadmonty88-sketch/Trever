import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReviewsSection = ({ reviews, rating, totalReviews }) => {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [expandedReviews, setExpandedReviews] = useState(new Set());

  const displayedReviews = showAllReviews ? reviews : reviews?.slice(0, 3);

  const toggleReviewExpansion = (reviewId) => {
    const newExpanded = new Set(expandedReviews);
    if (newExpanded?.has(reviewId)) {
      newExpanded?.delete(reviewId);
    } else {
      newExpanded?.add(reviewId);
    }
    setExpandedReviews(newExpanded);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews?.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-semibold">Reviews & Ratings</h2>
        
        <div className="flex items-center space-x-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="px-3 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>
      </div>
      {/* Rating Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 bg-card/50 rounded-xl border border-border">
        {/* Overall Rating */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-3 mb-3">
            <span className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {rating}
            </span>
            <div>
              <div className="flex items-center space-x-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={20}
                    className={i < Math.floor(rating) ? 'text-accent fill-current' : 'text-muted-foreground'}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Based on {totalReviews} reviews
              </p>
            </div>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1]?.map((stars) => (
            <div key={stars} className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 w-12">
                <span className="text-sm">{stars}</span>
                <Icon name="Star" size={12} className="text-accent" />
              </div>
              
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${totalReviews > 0 ? (ratingDistribution?.[stars] / totalReviews) * 100 : 0}%`
                  }}
                />
              </div>
              
              <span className="text-sm text-muted-foreground w-8">
                {ratingDistribution?.[stars]}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Reviews List */}
      <div className="space-y-4">
        {displayedReviews?.map((review) => (
          <div
            key={review?.id}
            className="p-6 bg-card/30 rounded-xl border border-border hover:border-primary/30 transition-colors duration-300"
          >
            {/* Review Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
                  <img
                    src={review?.user?.avatar}
                    alt={review?.user?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground">{review?.user?.name}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          className={i < review?.rating ? 'text-accent fill-current' : 'text-muted-foreground'}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(review?.date)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Verified Purchase Badge */}
              {review?.verified && (
                <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 text-success rounded-lg">
                  <Icon name="ShieldCheck" size={14} />
                  <span className="text-xs font-medium">Verified Purchase</span>
                </div>
              )}
            </div>

            {/* Review Content */}
            <div className="space-y-3">
              <p className="text-muted-foreground leading-relaxed">
                {expandedReviews?.has(review?.id) || review?.comment?.length <= 200
                  ? review?.comment
                  : `${review?.comment?.substring(0, 200)}...`
                }
              </p>

              {review?.comment?.length > 200 && (
                <button
                  onClick={() => toggleReviewExpansion(review?.id)}
                  className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1"
                >
                  <span>
                    {expandedReviews?.has(review?.id) ? 'Show less' : 'Read more'}
                  </span>
                  <Icon 
                    name={expandedReviews?.has(review?.id) ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                  />
                </button>
              )}

              {/* Review Images */}
              {review?.images && review?.images?.length > 0 && (
                <div className="flex space-x-2 mt-3">
                  {review?.images?.map((image, index) => (
                    <div
                      key={index}
                      className="w-16 h-16 rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary/50 transition-colors duration-200"
                    >
                      <img
                        src={image}
                        alt={`Review image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Helpful Actions */}
              <div className="flex items-center space-x-4 pt-3 border-t border-border">
                <button className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  <Icon name="ThumbsUp" size={16} />
                  <span>Helpful ({review?.helpful})</span>
                </button>
                
                <button className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  <Icon name="MessageCircle" size={16} />
                  <span>Reply</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Load More Reviews */}
      {reviews?.length > 3 && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(!showAllReviews)}
            iconName={showAllReviews ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
          >
            {showAllReviews ? 'Show Less Reviews' : `Show All ${reviews?.length} Reviews`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;