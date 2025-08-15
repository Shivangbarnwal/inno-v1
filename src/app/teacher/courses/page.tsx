'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Box, Button, Container, TextField, Typography, List, ListItem, ListItemText } from '@mui/material';

export default function TeacherCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadCourses = async () => {
    try {
      const data = await api('/api/courses/my'); // calls teacher-only endpoint
      setCourses(data.courses || []);
    } catch (err) {
      console.error(err);
    }
  };

  const createCourse = async () => {
    try {
      await api('/api/courses', {
        method: 'POST',
        body: JSON.stringify({ title, description })
      });
      setTitle('');
      setDescription('');
      loadCourses();
    } catch (err) {
      console.error(err);
    }
  };

  const publishCourse = async (id: string) => {
    try {
      await api(`/api/courses/${id}/publish`, { method: 'PATCH' });
      loadCourses();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <Container>
      <Typography variant="h4" mt={4} mb={2}>My Courses</Typography>

      {/* Create Course */}
      <Box display="flex" gap={2} mb={3} flexDirection="column" maxWidth={400}>
        <TextField label="Course Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline />
        <Button variant="contained" onClick={createCourse}>Create Course</Button>
      </Box>

      {/* List Courses */}
      <List>
        {courses.map(course => (
          <ListItem key={course._id} divider>
            <ListItemText
              primary={`${course.title} ${course.published ? '(Published)' : '(Draft)'}`}
              secondary={course.description}
            />
            {!course.published && (
              <Button variant="outlined" onClick={() => publishCourse(course._id)}>Publish</Button>
            )}
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
