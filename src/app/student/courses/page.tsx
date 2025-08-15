'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Box, Button, Container, Typography, List, ListItem, ListItemText } from '@mui/material';

export default function StudentCoursesPage() {
  const [publishedCourses, setPublishedCourses] = useState<any[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);

  const loadPublished = async () => {
    try {
      const data = await api('/api/courses');
      setPublishedCourses(data.courses || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadEnrolled = async () => {
    try {
      const data = await api('/api/courses/enrolled');
      setEnrolledCourses(data.courses || []);
    } catch (err) {
      console.error(err);
    }
  };

  const enroll = async (id: string) => {
    try {
      await api(`/api/courses/${id}/enroll`, { method: 'POST' });
      loadEnrolled();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadPublished();
    loadEnrolled();
  }, []);

  return (
    <Container>
      <Typography variant="h4" mt={4} mb={2}>Available Courses</Typography>
      <List>
        {publishedCourses.map(course => (
          <ListItem key={course._id} divider>
            <ListItemText
              primary={`${course.title} by ${course.teacher?.name || 'Unknown'}`}
              secondary={course.description}
            />
            <Button
              variant="outlined"
              onClick={() => enroll(course._id)}
              disabled={enrolledCourses.some(c => c._id === course._id)}
            >
              {enrolledCourses.some(c => c._id === course._id) ? 'Enrolled' : 'Enroll'}
            </Button>
          </ListItem>
        ))}
      </List>

      <Typography variant="h5" mt={4} mb={2}>My Enrolled Courses</Typography>
      <List>
        {enrolledCourses.map(course => (
          <ListItem key={course._id} divider>
            <ListItemText
              primary={`${course.title}`}
              secondary={course.description}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
