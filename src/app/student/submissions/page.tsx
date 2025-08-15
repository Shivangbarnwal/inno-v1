'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Box, Container, Typography, List, Divider } from '@mui/material';

export default function StudentSubmissionsPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSubmissions = async () => {
    try {
      // This endpoint returns only the logged-in student's submissions
      const data = await api('/api/submissions/mine');
      setSubmissions(data.submissions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  if (loading) {
    return <Container><Typography>Loading...</Typography></Container>;
  }

  return (
    <Container>
      <Typography variant="h4" mt={4} mb={2}>My Submissions</Typography>

      {submissions.length === 0 ? (
        <Typography>No submissions yet.</Typography>
      ) : (
        <List>
          {submissions.map((s) => (
            <Box key={s._id} mb={3} p={2} border="1px solid #ddd" borderRadius="8px">
              <Typography variant="h6">
                {s.assignment?.title || 'Untitled Assignment'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Course: {s.assignment?.course?.title || 'Unknown'}
              </Typography>

              {/* Written answer */}
              {s.content && (
                <Box mt={1} mb={1}>
                  <Typography variant="subtitle1">Your Answer:</Typography>
                  <Typography variant="body1">{s.content}</Typography>
                </Box>
              )}

              {/* Uploaded files */}
              {s.files?.length > 0 && (
                <Box mt={1} mb={1}>
                  <Typography variant="subtitle1">Uploaded Files:</Typography>
                  {s.files.map((f: any, idx: number) => (
                    <a
                      key={idx}
                      href={`${process.env.NEXT_PUBLIC_API_BASE}${f.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'block', marginTop: '4px' }}
                    >
                      📄 {f.name}
                    </a>
                  ))}
                </Box>
              )}

              {/* Grade & feedback */}
              <Divider sx={{ my: 2 }} />
              {s.score !== undefined ? (
                <Box>
                  <Typography variant="subtitle1">Score: {s.score}</Typography>
                  {s.feedback && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Feedback: {s.feedback}
                    </Typography>
                  )}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Not graded yet
                </Typography>
              )}
            </Box>
          ))}
        </List>
      )}
    </Container>
  );
}
