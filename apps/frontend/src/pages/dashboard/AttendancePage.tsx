import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, X, Clock, Download } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import api from '@/lib/api';

export function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedBatch, setSelectedBatch] = useState('');
  const queryClient = useQueryClient();

  const { data: attendance = [] } = useQuery({
    queryKey: ['attendance', selectedBatch, selectedDate],
    queryFn: async () => {
      if (!selectedBatch) return [];
      const res = await api.get(`/attendance/${selectedBatch}/${selectedDate}`);
      return res.data.data || [];
    },
    enabled: !!selectedBatch,
  });

  const markAttendanceMutation = useMutation({
    mutationFn: async (data: any) => {
      await api.post('/attendance/mark', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
      toast.success('Attendance marked successfully');
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
          <p className="text-muted-foreground">Mark and track student attendance</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Today's Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-green-600">216 of 248 present</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89%</div>
            <p className="text-xs text-muted-foreground">Average</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Absent Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-red-600">Requires follow-up</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Approved</p>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Marking */}
      <Card>
        <CardHeader>
          <CardTitle>Mark Attendance</CardTitle>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium">Select Batch</label>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="">Choose a batch...</option>
                <option value="batch1">Mathematics 10-A</option>
                <option value="batch2">Physics 11-B</option>
                <option value="batch3">Chemistry 12-A</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {!selectedBatch ? (
            <div className="py-12 text-center text-muted-foreground">
              <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Select a batch to mark attendance</p>
            </div>
          ) : attendance.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              <Clock className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No students enrolled in this batch</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="mb-4 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => toast.success('Marked all present')}>
                  <Check className="mr-2 h-4 w-4" />
                  Mark All Present
                </Button>
                <Button size="sm" variant="outline" onClick={() => toast.success('Marked all absent')}>
                  <X className="mr-2 h-4 w-4" />
                  Mark All Absent
                </Button>
              </div>
              <div className="divide-y rounded-lg border">
                {attendance.map((student: any, index: number) => (
                  <motion.div
                    key={student._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 hover:bg-gray-50"
                  >
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">Roll No: {student.rollNumber}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={student.status === 'present' ? 'default' : 'outline'}
                        onClick={() => toast.success('Marked present')}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={student.status === 'absent' ? 'default' : 'outline'}
                        onClick={() => toast.success('Marked absent')}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={student.status === 'late' ? 'default' : 'outline'}
                        onClick={() => toast.success('Marked late')}
                      >
                        <Clock className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="pt-4">
                <Button
                  className="w-full"
                  onClick={() => {
                    markAttendanceMutation.mutate({
                      batchId: selectedBatch,
                      date: selectedDate,
                      records: attendance,
                    });
                  }}
                >
                  Save Attendance
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
