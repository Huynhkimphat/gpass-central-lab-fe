
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { ReportData, ReportStatus, ReportType } from './type';
import { PostData, CommentData, ReplyData } from '../../post/_lib/type';
import reportsData from './reports.json';
import { INITIAL_MOCK_POSTS } from '../../post/_lib/mock-data';

const REPORTS_STORAGE_KEY = 'gp_admin_reports_v4';
const POSTS_STORAGE_KEY = 'gp_admin_posts_v8';

interface ReportStoreContextType {
  reports: ReportData[];
  posts: PostData[];
  isLoading: boolean;
  approveReport: (reportId: string) => void;
  rejectReport: (reportId: string) => void;
  getReportById: (id: string) => ReportData | undefined;
  getPostById: (id: string) => PostData | undefined;
  getTargetContent: (report: ReportData) => { content: string, author?: any } | null;
}

const ReportStoreContext = createContext<ReportStoreContextType | undefined>(undefined);

export function ReportStoreProvider({ children }: { children: React.ReactNode }) {
  const [reports, setReports] = useState<ReportData[]>([]);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay

      const savedReports = localStorage.getItem(REPORTS_STORAGE_KEY);
      const savedPosts = localStorage.getItem(POSTS_STORAGE_KEY);

      if (savedReports) {
        setReports(JSON.parse(savedReports));
      } else {
        setReports(reportsData as unknown as ReportData[]);
        localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reportsData));
      }

      if (savedPosts) {
        setPosts(JSON.parse(savedPosts));
      } else {
        setPosts(INITIAL_MOCK_POSTS);
        // We don't save to localStorage here to avoid overwriting PostStore logic if they run concurrently or if this is just a read view.
        // However, to ensure consistency if the user navigates to Post page later, we might want to.
        // But PostStore handles initialization if empty.
        // For report view, we just need data to display.
      }

      setIsLoading(false);
    };

    fetchData();
  }, []);

  // Persistence
  useEffect(() => {
    if (!isLoading && reports.length > 0) {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
    }
  }, [reports, isLoading]);

  useEffect(() => {
    if (!isLoading && posts.length > 0) {
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    }
  }, [posts, isLoading]);

  const getReportById = useCallback((id: string) => {
    return reports.find(r => r.id === id);
  }, [reports]);

  const getPostById = useCallback((id: string) => {
    return posts.find(p => p.id === id);
  }, [posts]);

  const getTargetContent = useCallback((report: ReportData) => {
    const post = posts.find(p => p.id === report.postId);
    if (!post) return null;

    if (report.type === ReportType.POST) {
      return { content: post.content, author: post.author };
    } else if (report.type === ReportType.COMMENT) {
      const comment = post.comments?.find(c => c.id === report.targetId);
      return comment ? { content: comment.content, author: comment.author } : null;
    } else if (report.type === ReportType.REPLY) {
      for (const comment of post.comments || []) {
        const reply = comment.replies?.find(r => r.id === report.targetId);
        if (reply) return { content: reply.content, author: reply.author };
      }
    }
    return null;
  }, [posts]);

  const approveReport = useCallback((reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    const targetId = report.targetId;
    const targetType = report.type;
    const postId = report.postId;

    // Update Reports
    const newReports = reports.map(r => {
      if (r.targetId === targetId) {
        return {
          ...r,
          status: ReportStatus.APPROVED,
          actionTaken: {
            action: 'Approve',
            by: 'Admin',
            on: new Date().toISOString()
          }
        } as ReportData;
      }
      return r;
    });
    setReports(newReports);

    // Update Post Content Status (Hide it)
    setPosts(prevPosts => {
      return prevPosts.map(p => {
        if (p.id === postId) {
          if (targetType === ReportType.POST) {
            return { ...p, status: 'hidden' as any };
          } else if (targetType === ReportType.COMMENT) {
            const newComments = p.comments?.map(c => {
              if (c.id === targetId) {
                return { ...c, status: 'hidden' as any };
              }
              return c;
            });
            return { ...p, comments: newComments };
          } else if (targetType === ReportType.REPLY) {
            const newComments = p.comments?.map(c => {
              const newReplies = c.replies?.map(r => {
                if (r.id === targetId) {
                  return { ...r, status: 'hidden' as any };
                }
                return r;
              });
              return { ...c, replies: newReplies };
            });
            return { ...p, comments: newComments };
          }
        }
        return p;
      });
    });

  }, [reports, posts]);

  const rejectReport = useCallback((reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    setReports(prev => prev.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          status: ReportStatus.REJECTED,
          actionTaken: {
            action: 'Reject',
            by: 'Admin',
            on: new Date().toISOString()
          }
        };
      }
      return r;
    }));
  }, [reports]);

  const value = useMemo(() => ({
    reports,
    posts,
    isLoading,
    approveReport,
    rejectReport,
    getReportById,
    getPostById,
    getTargetContent
  }), [reports, posts, isLoading, approveReport, rejectReport, getReportById, getPostById, getTargetContent]);

  return (
    <ReportStoreContext.Provider value={value}>
      {children}
    </ReportStoreContext.Provider>
  );
}

export function useReportStore() {
  const context = useContext(ReportStoreContext);
  if (context === undefined) {
    throw new Error('useReportStore must be used within a ReportStoreProvider');
  }
  return context;
}
