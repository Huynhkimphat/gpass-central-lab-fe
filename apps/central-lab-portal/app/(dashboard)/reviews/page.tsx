'use client';

import { useState } from 'react';

import { Star, ThumbsDown, ThumbsUp } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      testId: 'WS-2024-001',
      reviewer: 'John Smith',
      rating: 5,
      comment: 'Excellent test accuracy and detailed results',
      date: '2024-01-20',
      helpful: 8,
      type: 'Positive',
    },
    {
      id: 2,
      testId: 'SO-2024-045',
      reviewer: 'Sarah Johnson',
      rating: 4,
      comment: 'Good results but took longer than expected',
      date: '2024-01-19',
      helpful: 5,
      type: 'Neutral',
    },
    {
      id: 3,
      testId: 'WS-2024-002',
      reviewer: 'Mike Chen',
      rating: 5,
      comment: 'Very satisfied with the water quality analysis',
      date: '2024-01-18',
      helpful: 12,
      type: 'Positive',
    },
  ]);

  const [newReview, setNewReview] = useState({
    testId: '',
    rating: '5',
    comment: '',
  });

  const handleAddReview = () => {
    if (newReview.testId && newReview.comment) {
      setReviews([
        ...reviews,
        {
          id: reviews.length + 1,
          testId: newReview.testId,
          reviewer: 'Current User',
          rating: parseInt(newReview.rating),
          comment: newReview.comment,
          date: new Date().toISOString().split('T')[0],
          helpful: 0,
          type:
            newReview.rating === '5'
              ? 'Positive'
              : newReview.rating === '3'
                ? 'Neutral'
                : 'Negative',
        },
      ]);
      setNewReview({ testId: '', rating: '5', comment: '' });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Positive':
        return 'bg-[#D1FAE5] text-[#065F46]';
      case 'Neutral':
        return 'bg-[#FEF3C7] text-[#92400E]';
      case 'Negative':
        return 'bg-[#FEE2E2] text-[#7F1D1D]';
      default:
        return 'bg-[#E7EAED] text-[#718096]';
    }
  };

  return (
    <Card className='flex-1 p-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[#1A202C]'>Quality Reviews</h1>
        <p className='text-[#718096] mt-1'>
          Review and provide feedback on laboratory test quality
        </p>
      </div>

      {/* Add New Review */}
      <Card className='border-[#E7EAED] mb-8 border-2 border-[#0B5F6F]'>
        <CardHeader>
          <CardTitle>Submit New Review</CardTitle>
          <CardDescription>Provide feedback on a completed test</CardDescription>
        </CardHeader>
        <CardContent className='space-y-5'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
              <label className='block text-sm font-medium text-[#1A202C] mb-2'>
                Test ID
              </label>
              <Select
                value={newReview.testId}
                onValueChange={(val) =>
                  setNewReview((prev) => ({ ...prev, testId: val }))
                }
              >
                <SelectTrigger className='border-[#E7EAED] min-w-[250px] text-[#1A202C]'>
                  <SelectValue placeholder='Select a test' />
                </SelectTrigger>
                <SelectContent className='min-w-[250px]'>
                  <SelectItem value='WS-2024-001'>WS-2024-001 (Water Quality)</SelectItem>
                  <SelectItem value='SO-2024-045'>SO-2024-045 (Soil Analysis)</SelectItem>
                  <SelectItem value='WS-2024-002'>WS-2024-002 (Water Sample)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className='block text-sm font-medium text-[#1A202C] mb-2'>
                Rating
              </label>
              <Select
                value={newReview.rating}
                onValueChange={(val) =>
                  setNewReview((prev) => ({ ...prev, rating: val }))
                }
              >
                <SelectTrigger className='border-[#E7EAED] text-[#1A202C]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='5'>⭐⭐⭐⭐⭐ Excellent</SelectItem>
                  <SelectItem value='4'>⭐⭐⭐⭐ Good</SelectItem>
                  <SelectItem value='3'>⭐⭐⭐ Average</SelectItem>
                  <SelectItem value='2'>⭐⭐ Fair</SelectItem>
                  <SelectItem value='1'>⭐ Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-[#1A202C] mb-2'>
              Review Comment
            </label>
            <Textarea
              placeholder='Share your feedback about the test quality and accuracy...'
              value={newReview.comment}
              onChange={(e) =>
                setNewReview((prev) => ({ ...prev, comment: e.target.value }))
              }
              rows={4}
              className='border-[#E7EAED] text-[#1A202C] placeholder:text-[#718096]'
            />
          </div>

          <div className='flex gap-3 justify-end'>
            <Button
              variant='outline'
              className='border-[#E7EAED] text-[#0B5F6F] bg-transparent'
              onClick={() => setNewReview({ testId: '', rating: '5', comment: '' })}
            >
              Clear
            </Button>
            <Button
              onClick={handleAddReview}
              className='bg-[#0B5F6F] hover:bg-[#084A5A] text-white'
            >
              Submit Review
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className='space-y-6'>
        <h2 className='text-xl font-semibold text-[#1A202C]'>
          Recent Reviews ({reviews.length})
        </h2>

        {reviews.map((review) => (
          <Card key={review.id} className='border-[#E7EAED]'>
            <CardContent className='pt-6'>
              <div className='flex items-start justify-between mb-4'>
                <div>
                  <div className='flex items-center gap-2 mb-2'>
                    <p className='font-semibold text-[#1A202C]'>{review.testId}</p>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(review.type)}`}
                    >
                      {review.type}
                    </span>
                  </div>
                  <p className='text-sm text-[#718096]'>
                    by {review.reviewer} on {review.date}
                  </p>
                </div>
                <div className='text-right'>
                  <div className='flex items-center gap-1 justify-end mb-2'>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-[#E8A73C] text-[#E8A73C]'
                            : 'text-[#D1D5DB]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className='text-sm font-semibold text-[#1A202C]'>
                    {review.rating}/5
                  </p>
                </div>
              </div>

              <p className='text-sm text-[#1A202C] mb-4 p-3 bg-[#F8FAFB] rounded border border-[#E7EAED]'>
                {review.comment}
              </p>

              <div className='flex items-center gap-4'>
                <Button
                  variant='ghost'
                  size='sm'
                  className='text-[#718096] hover:text-[#10B981]'
                >
                  <ThumbsUp className='w-4 h-4 mr-2' />
                  Helpful ({review.helpful})
                </Button>
                <Button
                  variant='ghost'
                  size='sm'
                  className='text-[#718096] hover:text-[#DC2626]'
                >
                  <ThumbsDown className='w-4 h-4 mr-2' />
                  Not Helpful
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Card>
  );
}
