{activeButton === "Seeds" && 
    <Grid container spacing={1} sx={{marginBottom:"1.5rem",position:"relative",left:"0rem",width:"100%"}}>

<Paper
  elevation={3}
  sx={{
    borderRadius: '1.5rem',
    backgroundColor: '#F3F3F3',
    boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
    p: 3,
    width: "100%"
  }}
>
  <Box sx={{ width: '100%', fontFamily: "Poppins" }}>
    <Typography variant="h4" fontWeight={700} color="#141B34" style={{ fontFamily: "Poppins" }}>
      Credit Score Factors
    </Typography>
    <Typography
      variant="body2"
      sx={{ fontFamily: "Poppins", fontSize: '12px', color: '#5F5F5F', mt: 0.5 }}
    >
      Detailed breakdown of what affects your agricultural credit score
    </Typography>

    {/* Parent container for 2 boxes */}
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        mt: 4,
        gap: 2
      }}
    >
      {/* Box 1 */}
      <Box
        sx={{
          backgroundColor: 'white',
          width: { xs: '100%', sm: '48%' },
          textAlign: 'left',
          p: 2,
          borderRadius: '1rem',
          boxShadow: '0px 1px 5px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Progress Bar 1 */}
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 0.5 }}>
          Payment History
        </Typography>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 0.5 }}>
          High Impact
        </Typography>
        <Box sx={{ position: 'relative', width: '97%', backgroundColor: '#E3DDDD', height: 10, borderRadius: 5, mb: 0.5 }}>
          <Box sx={{ width: '85%', height: '100%', backgroundColor: '#0A9C36' }} />
          <Box sx={{ position: 'absolute', top: '-2px', right: '-30px', fontSize: '12px' }}>85%</Box>
        </Box>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 2 }}>
          Consistent on-time payments for farm supplies and loans
        </Typography>

        {/* Progress Bar 2 */}
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 0.5 }}>
          Payment History
        </Typography>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 0.5 }}>
          High Impact
        </Typography>
        <Box sx={{ position: 'relative', width: '97%', backgroundColor: '#E3DDDD', height: 10, borderRadius: 5, mb: 0.5 }}>
          <Box sx={{ width: '85%', height: '100%', backgroundColor: '#0A9C36' }} />
          <Box sx={{ position: 'absolute', top: '-2px', right: '-30px', fontSize: '12px' }}>85%</Box>
        </Box>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 2 }}>
          Consistent on-time payments for farm supplies and loans
        </Typography>

        {/* Progress Bar 3 */}
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 0.5 }}>
          Payment History
        </Typography>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 0.5 }}>
          High Impact
        </Typography>
        <Box sx={{ position: 'relative', width: '97%', backgroundColor: '#E3DDDD', height: 10, borderRadius: 5, mb: 0.5 }}>
          <Box sx={{ width: '85%', height: '100%', backgroundColor: '#0A9C36' }} />
          <Box sx={{ position: 'absolute', top: '-2px', right: '-30px', fontSize: '12px' }}>85%</Box>
        </Box>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F' }}>
          Consistent on-time payments for farm supplies and loans
        </Typography>
      </Box>

      {/* Box 2 */}
      <Box
        sx={{
          backgroundColor: 'white',
          width: { xs: '100%', sm: '48%' },
          textAlign: 'left',
          p: 2,
          borderRadius: '1rem',
          boxShadow: '0px 1px 5px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Progress Bar 1 */}
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 0.5 }}>
          Payment History
        </Typography>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 0.5 }}>
          High Impact
        </Typography>
        <Box sx={{ position: 'relative', width: '97%', backgroundColor: '#E3DDDD', height: 10, borderRadius: 5, mb: 0.5 }}>
          <Box sx={{ width: '85%', height: '100%', backgroundColor: '#0A9C36' }} />
          <Box sx={{ position: 'absolute', top: '-2px', right: '-30px', fontSize: '12px' }}>85%</Box>
        </Box>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 2 }}>
          Consistent on-time payments for farm supplies and loans
        </Typography>

        {/* Progress Bar 2 */}
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 0.5 }}>
          Payment History
        </Typography>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F', mb: 0.5 }}>
          High Impact
        </Typography>
        <Box sx={{ position: 'relative', width: '97%', backgroundColor: '#E3DDDD', height: 10, borderRadius: 5, mb: 0.5 }}>
          <Box sx={{ width: '85%', height: '100%', backgroundColor: '#0A9C36' }} />
          <Box sx={{ position: 'absolute', top: '-2px', right: '-30px', fontSize: '12px' }}>85%</Box>
        </Box>
        <Typography sx={{ fontSize: '12px', color: '#5F5F5F' }}>
          Consistent on-time payments for farm supplies and loans
        </Typography>
      </Box>
    </Box>
  </Box>
</Paper>

  </Grid> 

   }
