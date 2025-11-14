import React from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Card, CardContent, Typography, Box, Button } from "@mui/material";

export default function Dashboard() {
  return (
    <DashboardLayout title="Dashboard">
      <Box display="flex" gap={2} flexWrap="wrap">
        
        {/* Today Status Card */}
        <Card sx={{ width: 300, p: 2 }}>
          <CardContent>
            <Typography variant="h6">Today's Meal</Typography>
            <Typography sx={{ mt: 1 }} color="text.secondary">
              (will connect API later)
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }} disabled>
              Status
            </Button>
          </CardContent>
        </Card>

        {/* Tomorrow Booking Card */}
        <Card sx={{ width: 300, p: 2 }}>
          <CardContent>
            <Typography variant="h6">Tomorrow's Booking</Typography>
            <Typography sx={{ mt: 1 }} color="text.secondary">
              Toggle will come here
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }} disabled>
              Toggle Booking
            </Button>
          </CardContent>
        </Card>

        {/* Weekly Settings Shortcut */}
        <Card sx={{ width: 300, p: 2 }}>
          <CardContent>
            <Typography variant="h6">Weekly Settings</Typography>
            <Typography sx={{ mt: 1 }} color="text.secondary">
              Quick link
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => (window.location.href = "/weekly")}
            >
              Open
            </Button>
          </CardContent>
        </Card>

      </Box>
    </DashboardLayout>
  );
}
